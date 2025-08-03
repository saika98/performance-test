import datetime
from main import SessionLocal, TrainingEvaluation, TrainingEvaluationItem, User

def init_training_evaluation_data():
    db = SessionLocal()
    
    try:
        # ユーザーが存在するか確認
        user = db.query(User).filter(User.id == 1).first()
        if not user:
            print("ユーザーが見つかりません。先にユーザーを作成してください。")
            return
        
        # 既存のトレーニング評価を削除（重複を避けるため）
        db.query(TrainingEvaluationItem).delete()
        db.query(TrainingEvaluation).delete()
        db.commit()
        
        # サンプル評価データを作成
        evaluation = TrainingEvaluation(
            user_id=1,
            evaluation_date=datetime.date(2024, 1, 15),
            evaluator_name="田中先生",
            total_score=20,
            max_total_score=32,
            notes="基本的な動作は良好。デッドリフトの改善が必要。"
        )
        db.add(evaluation)
        db.commit()
        db.refresh(evaluation)
        
        # 評価項目を作成
        items = [
            {
                "item_name": "スクワット動作",
                "description": "正しいフォームでのスクワットができる",
                "score": 3,
                "max_score": 4,
                "category": "基本動作"
            },
            {
                "item_name": "ヒンジ動作",
                "description": "股関節を正しく使ったヒンジ動作ができる",
                "score": 2,
                "max_score": 4,
                "category": "基本動作"
            },
            {
                "item_name": "プッシュアップ",
                "description": "正しいフォームでのプッシュアップができる",
                "score": 4,
                "max_score": 4,
                "category": "上半身"
            },
            {
                "item_name": "プランク",
                "description": "安定したプランク姿勢を保てる",
                "score": 3,
                "max_score": 4,
                "category": "体幹"
            },
            {
                "item_name": "ランジ",
                "description": "正しいフォームでのランジができる",
                "score": 2,
                "max_score": 4,
                "category": "下半身"
            },
            {
                "item_name": "デッドリフト",
                "description": "正しいフォームでのデッドリフトができる",
                "score": 1,
                "max_score": 4,
                "category": "基本動作"
            },
            {
                "item_name": "オーバーヘッドプレス",
                "description": "正しいフォームでのオーバーヘッドプレスができる",
                "score": 2,
                "max_score": 4,
                "category": "上半身"
            },
            {
                "item_name": "バーピー",
                "description": "正しいフォームでのバーピーができる",
                "score": 3,
                "max_score": 4,
                "category": "全身"
            }
        ]
        
        for item_data in items:
            item = TrainingEvaluationItem(
                evaluation_id=evaluation.id,
                **item_data
            )
            db.add(item)
        
        db.commit()
        print("トレーニング評価のサンプルデータが正常に作成されました！")
        print(f"評価ID: {evaluation.id}")
        print(f"ユーザー: {user.name}")
        print(f"評価者: {evaluation.evaluator_name}")
        print(f"評価日: {evaluation.evaluation_date}")
        print(f"総合スコア: {evaluation.total_score}/{evaluation.max_total_score}")
        
    except Exception as e:
        print(f"エラーが発生しました: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    init_training_evaluation_data() 