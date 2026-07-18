const defaultProgress = {
    completedLessons: 0,
    questionsAnswered: 0,
    totalScore: 0,
    scoreCount: 0,
    badges: [],

    digestiveCompleted: false,
    mealCompleted: false
};


// LẤY TIẾN ĐỘ
function getProgress() {

    const saved =
        localStorage.getItem("aiNutritionProgress");

    if (saved) {

        return {
            ...defaultProgress,
            ...JSON.parse(saved)
        };

    }

    saveProgress(defaultProgress);

    return defaultProgress;

}


// LƯU TIẾN ĐỘ
function saveProgress(progress) {

    localStorage.setItem(
        "aiNutritionProgress",
        JSON.stringify(progress)
    );

}


// HOÀN THÀNH HÀNH TRÌNH TIÊU HÓA
function completeDigestive() {

    const progress = getProgress();

    if (!progress.digestiveCompleted) {

        progress.digestiveCompleted = true;

        progress.completedLessons++;

        saveProgress(progress);

    }

}


// HOÀN THÀNH BỮA ĂN THÔNG MINH
function completeMeal() {

    const progress = getProgress();

    if (!progress.mealCompleted) {

        progress.mealCompleted = true;

        progress.completedLessons++;

        saveProgress(progress);

    }

}


// CỘNG CÂU HỎI
function addQuestion() {

    const progress = getProgress();

    progress.questionsAnswered++;

    saveProgress(progress);

}


// ĐIỂM TRUNG BÌNH
function getAverageScore() {

    return 0;

}