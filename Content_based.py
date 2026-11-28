import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


connection = mysql.connector.connect(
    host='localhost',
    user='root',
    password='N123456',
    database='elearning'
)


cursor = connection.cursor(dictionary=True)  


cursor.execute("SELECT * FROM QuizProgress")
progress_rows = cursor.fetchall()
df_progress = pd.DataFrame(progress_rows)


cursor.execute("SELECT * FROM Quizzes")
quiz_rows = cursor.fetchall()
df_quizzes = pd.DataFrame(quiz_rows)



def calculate_recommendation(easy_percent, medium_percent, hard_percent):
    if easy_percent <= 50:
        recommendation_level = "easy"

    elif easy_percent >= 60 and medium_percent >= 60 and hard_percent < 40:
        recommendation_level = "medium"

    elif hard_percent >= 60:
        recommendation_level = "hard"

    else:
        recommendation_level = "medium"

    return recommendation_level

def recommend_similar_quizzes(user_id):
    user_progress = df_progress[df_progress['student_id'] == user_id]
    user_progress = user_progress.sort_values(by='end_time', ascending=False)  # latest first

    all_recommended_quizzes = []
    seen_quizzes = set()

    difficulty_strategy = {
        "easy": ["easy"],
        "easy-medium": ["medium"],         
        "medium": ["medium"],
        "medium-hard": ["hard"], 
        "hard": ["hard"]
    }

    for _, row in user_progress.iterrows():
        topic = row['topic']
        easy_percent = row['easy_percent']
        medium_percent = row['medium_percent']
        hard_percent = row['hard_percent']

        recommendation_level, _, _ = calculate_recommendation(
            easy_percent, medium_percent, hard_percent
        )

        selected_difficulties = difficulty_strategy.get(recommendation_level, ["easy"])

        for difficulty in selected_difficulties:
            filtered = df_quizzes[
                (df_quizzes['topic'].str.lower() == topic) &
                (df_quizzes['difficulty'].str.lower() == difficulty)
            ]

            quiz_scores = []
            for _, quiz_row in filtered.sample(frac=1).iterrows():  # shuffle
                quiz_id = quiz_row['quiz_id']
                quiz_name = quiz_row['quiz_name']

                if quiz_name in seen_quizzes:
                    continue

                seen_quizzes.add(quiz_name)
                quiz_index = df_quizzes[df_quizzes['quiz_id'] == quiz_id].index[0]
                similarities = list(enumerate(cosine_sim[quiz_index]))
                sorted_similar = sorted(similarities, key=lambda x: x[1], reverse=True)

                for i in sorted_similar[1:]:
                    similar_quiz = df_quizzes.iloc[i[0]]
                    similar_name = similar_quiz['quiz_name']
                    score = i[1]

                    if similar_name not in seen_quizzes:
                        seen_quizzes.add(similar_name)
                        quiz_scores.append((similar_name, score))
                        break

                if quiz_scores:
                    all_recommended_quizzes.extend(quiz_scores[:1])  # Only 1 per difficulty

                if len(all_recommended_quizzes) >= 10:
                    return all_recommended_quizzes[:10]

    # 🔁 Fill in with random unseen quizzes if less than 10
    if len(all_recommended_quizzes) < 6:
        remaining = 6 - len(all_recommended_quizzes)
        extra_quizzes = df_quizzes[~df_quizzes['quiz_name'].isin(seen_quizzes)].sample(n=remaining, replace=False)

        for _, row in extra_quizzes.iterrows():
            all_recommended_quizzes.append((row['quiz_name'], 0.5))  # Dummy similarity

    return all_recommended_quizzes[:6]