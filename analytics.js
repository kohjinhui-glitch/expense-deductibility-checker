window.dataLayer = window.dataLayer || [];

function gtag() {
  window.dataLayer.push(arguments);
}

window.gtag = gtag;

gtag("js", new Date());
gtag("config", "G-K3MP4V81KD");

window.trackFilterSelection = function (expenseType, selectionMethod) {
  gtag("event", "filter_selected", {
    expense_type: expenseType,
    selection_method: selectionMethod,
  });
};

window.trackNoResultSearch = function (searchTerm) {
  gtag("event", "search_no_results", {
    search_term: searchTerm,
  });
};

window.trackQuestionnaireAnswer = function (questionIndex, answer) {
  gtag("event", "questionnaire_answered", {
    question_index: String(questionIndex),
    answer: answer,
  });
};

window.trackQuestionnaireResult = function (result) {
  gtag("event", "questionnaire_completed", {
    result: result,
  });
};