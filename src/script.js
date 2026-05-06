(() => {
  const questions = window.DIAGNOSIS_QUESTIONS || [];
  const results = window.DIAGNOSIS_RESULTS || {};

  const axes = [
    ["E", "I"],
    ["T", "U"],
    ["S", "M"],
    ["C", "D"]
  ];

  const state = {
    currentIndex: 0,
    scores: createInitialScores()
  };

  const screen = document.querySelector("#screen");
  const progressArea = document.querySelector("#progressArea");
  const progressBar = document.querySelector("#progressBar");
  const questionCount = document.querySelector("#questionCount");
  const progressPercent = document.querySelector("#progressPercent");

  document.addEventListener("DOMContentLoaded", init);
  document.addEventListener("keydown", handleKeydown);

  function init() {
    if (!questions.length) {
      renderError("質問データが見つかりません。src/data/questions.js を確認してください。");
      return;
    }

    renderStart();
  }

  function createInitialScores() {
    return axes.flat().reduce((scores, key) => {
      scores[key] = 0;
      return scores;
    }, {});
  }

  function renderStart() {
    progressArea.hidden = true;
    progressBar.style.width = "0%";
    progressPercent.textContent = "0%";
    questionCount.textContent = `1 / ${questions.length}`;

    screen.innerHTML = `
      <article class="start-view">
        <div class="start-decoration start-decoration-left" aria-hidden="true">✧</div>
        <div class="start-decoration start-decoration-right" aria-hidden="true">♡</div>

        <p class="start-pill">脳イキタイプ診断 <span>Start</span></p>

        <header class="start-hero">
          <h1>
            <span>あなたの</span>
            <span>脳イキタイプを診断してみませんか？</span>
          </h1>
          <div class="wave-line" aria-hidden="true"></div>
        </header>

        <section class="start-message" aria-label="診断の説明">
          <button class="primary-button start-button" type="button" data-action="start">診断スタート</button>
          <p>
            直感で選ぶだけの簡単な質問に答えることで、<br />
            あなたの心地よいつながり方や、<br />
            本質的な魅力がわかります♡
          </p>
        </section>

        <section class="point-card" aria-labelledby="pointTitle">
          <h2 id="pointTitle">診断のポイント</h2>
          <div class="point-grid">
            <div class="point-item">
              <div class="point-icon heart-icon" aria-hidden="true">
                <svg viewBox="0 0 72 72" focusable="false">
                  <circle class="icon-ring" cx="36" cy="36" r="30" />
                  <path class="icon-line" d="M36 49.5C26.8 41.7 22 36.5 22 30.6c0-4.6 3.3-8.1 7.7-8.1 2.7 0 5.1 1.4 6.3 3.6 1.2-2.2 3.6-3.6 6.3-3.6 4.4 0 7.7 3.5 7.7 8.1 0 5.9-4.8 11.1-14 18.9Z" />
                </svg>
              </div>
              <h3>直感で選ぶだけ</h3>
              <p>考えすぎず、ピンときた方を選ぶだけでOK！</p>
            </div>
            <div class="point-item">
              <div class="point-icon speech-icon" aria-hidden="true">
                <svg viewBox="0 0 72 62" focusable="false">
                  <path d="M36 5C19.4 5 7 15.6 7 29.5c0 7.3 3.5 13.8 9.1 18.2L13.5 58l11.1-5.7c3.5 1.1 7.3 1.7 11.4 1.7 16.6 0 29-10.6 29-24.5S52.6 5 36 5Z" />
                  <circle cx="27" cy="30" r="3.8" />
                  <circle cx="36" cy="30" r="3.8" />
                  <circle cx="45" cy="30" r="3.8" />
                </svg>
              </div>
              <h3>10問の簡単診断</h3>
              <p>サクッと答えられる10問で、あなたのタイプを診断します。</p>
            </div>
            <div class="point-item">
              <div class="point-icon sparkle-icon" aria-hidden="true">
                <svg viewBox="0 0 72 72" focusable="false">
                  <circle class="icon-ring" cx="36" cy="36" r="30" />
                  <path class="icon-line" d="M36 20.5L40.7 31.3 51.5 36 40.7 40.7 36 51.5 31.3 40.7 20.5 36 31.3 31.3 36 20.5Z" />
                  <path class="icon-line icon-line-small" d="M50.5 17.5L52.2 21.8 56.5 23.5 52.2 25.2 50.5 29.5 48.8 25.2 44.5 23.5 48.8 21.8 50.5 17.5Z" />
                </svg>
              </div>
              <h3>すぐに結果がわかる</h3>
              <p>すべての質問に答えると、あなただけの診断結果が表示されます♡</p>
            </div>
          </div>
        </section>

        <section class="recommend-card" aria-labelledby="recommendTitle">
          <h2 id="recommendTitle">こんな人におすすめ</h2>
          <ul>
            <li>♡ 自分のことをもっと知りたい</li>
            <li>♡ 相性の良いタイプを知りたい</li>
            <li>♡ 心地よいつながり方を知りたい</li>
            <li>♡ 恋愛や人間関係をより良くしたい</li>
          </ul>
        </section>

        <p class="start-note">※ 診断は無料です。安心してご利用ください ✧</p>
      </article>
    `;

    screen.querySelector("[data-action='start']").addEventListener("click", startDiagnosis);
  }

  function startDiagnosis() {
    state.currentIndex = 0;
    state.scores = createInitialScores();
    progressArea.hidden = false;
    renderQuestion();
  }

  function renderQuestion() {
    const question = questions[state.currentIndex];
    const answeredCount = state.currentIndex;
    const progress = Math.round((answeredCount / questions.length) * 100);

    questionCount.textContent = `${state.currentIndex + 1} / ${questions.length}`;
    progressPercent.textContent = `${progress}%`;
    progressBar.style.width = `${progress}%`;

    screen.innerHTML = `
      <article class="question-view">
        <p class="section-pill">脳イキタイプ診断</p>
        <p class="question-label">Question ${state.currentIndex + 1}</p>
        <h2>${escapeHtml(question.text)}</h2>
        <div class="answer-list"></div>
      </article>
    `;

    const answerList = screen.querySelector(".answer-list");
    question.answers.forEach((answer, index) => {
      const button = document.createElement("button");
      button.className = "answer-button";
      button.type = "button";
      button.textContent = answer.label;
      button.addEventListener("click", () => selectAnswer(index));
      answerList.appendChild(button);
    });
  }

  function selectAnswer(answerIndex) {
    const question = questions[state.currentIndex];
    const answer = question.answers[answerIndex];

    Object.entries(answer.scores).forEach(([key, value]) => {
      state.scores[key] = (state.scores[key] || 0) + value;
    });

    state.currentIndex += 1;

    if (state.currentIndex < questions.length) {
      renderQuestion();
      return;
    }

    renderResultIntro();
  }

  function renderResultIntro() {
    progressBar.style.width = "100%";
    progressPercent.textContent = "100%";
    questionCount.textContent = `${questions.length} / ${questions.length}`;

    screen.innerHTML = `
      <article class="completion-view">
        <p class="start-pill">脳イキタイプ診断 <span>Result</span></p>

        <header class="completion-hero">
          <div class="completion-sparkle completion-sparkle-left" aria-hidden="true">✧</div>
          <div class="completion-sparkle completion-sparkle-right" aria-hidden="true">✧</div>
          <h1>すべてのタイプ診断が完了しました！</h1>
          <button class="primary-button completion-button" type="button" data-action="show-result">結果を見る</button>
          <p>
            あなたのタイプを知ることで、<br />
            心地よいつながり方がきっと見つかります♡
          </p>
        </header>

        <section class="point-card completion-point-card" aria-labelledby="completionPointTitle">
          <h2 id="completionPointTitle">診断結果の活用ポイント</h2>
          <div class="point-grid">
            <div class="point-item">
              <div class="point-icon heart-icon" aria-hidden="true">
                <svg viewBox="0 0 72 72" focusable="false">
                  <circle class="icon-ring" cx="36" cy="36" r="30" />
                  <path class="icon-line" d="M36 49.5C26.8 41.7 22 36.5 22 30.6c0-4.6 3.3-8.1 7.7-8.1 2.7 0 5.1 1.4 6.3 3.6 1.2-2.2 3.6-3.6 6.3-3.6 4.4 0 7.7 3.5 7.7 8.1 0 5.9-4.8 11.1-14 18.9Z" />
                </svg>
              </div>
              <h3>相手との相性を知る</h3>
              <p>相性の良いタイプを参考に、自然な関係を築きやすくなります。</p>
            </div>
            <div class="point-item">
              <div class="point-icon speech-icon" aria-hidden="true">
                <svg viewBox="0 0 72 62" focusable="false">
                  <path d="M36 5C19.4 5 7 15.6 7 29.5c0 7.3 3.5 13.8 9.1 18.2L13.5 58l11.1-5.7c3.5 1.1 7.3 1.7 11.4 1.7 16.6 0 29-10.6 29-24.5S52.6 5 36 5Z" />
                  <circle cx="27" cy="30" r="3.8" />
                  <circle cx="36" cy="30" r="3.8" />
                  <circle cx="45" cy="30" r="3.8" />
                </svg>
              </div>
              <h3>自分の傾向を理解する</h3>
              <p>自分の感じ方や反応の特徴を知ることで、自己肯定感が高まります。</p>
            </div>
            <div class="point-item">
              <div class="point-icon sparkle-icon" aria-hidden="true">
                <svg viewBox="0 0 72 72" focusable="false">
                  <circle class="icon-ring" cx="36" cy="36" r="30" />
                  <path class="icon-line" d="M36 20.5L40.7 31.3 51.5 36 40.7 40.7 36 51.5 31.3 40.7 20.5 36 31.3 31.3 36 20.5Z" />
                  <path class="icon-line icon-line-small" d="M50.5 17.5L52.2 21.8 56.5 23.5 52.2 25.2 50.5 29.5 48.8 25.2 44.5 23.5 48.8 21.8 50.5 17.5Z" />
                </svg>
              </div>
              <h3>心地よい関係を育てる</h3>
              <p>お互いのタイプを理解し合うことで、安心して深まれる関係を作れます。</p>
            </div>
          </div>
        </section>

        <p class="completion-message-card">あなたのタイプを大切に、素敵なつながりを育んでくださいね♡</p>
        <p class="start-note">※ この診断は自己理解と相性のヒントを目的としたエンタメコンテンツです ✧</p>
      </article>
    `;

    screen.querySelector("[data-action='show-result']").addEventListener("click", renderResult);
  }

  function renderResult() {
    const typeId = determineType();
    const result = results[typeId];
    const shareText = `私の脳イキタイプ診断結果は「${result?.name || typeId}」でした！`;
    const shareUrl = createShareUrl(shareText);

    progressBar.style.width = "100%";
    progressPercent.textContent = "100%";
    questionCount.textContent = `${questions.length} / ${questions.length}`;

    if (!result) {
      renderError(`診断結果「${typeId}」のデータが見つかりません。src/data/results.js を確認してください。`);
      return;
    }

    screen.innerHTML = `
      <article class="result-view">
        <p class="section-pill">Your Type</p>
        <h2>${escapeHtml(result.name)}</h2>
        <button class="image-zoom-button" type="button" data-action="zoom-image" aria-label="${escapeHtml(result.name)}の画像を拡大表示する">
          <img class="result-image" src="./public/images/${typeId}.jpg" alt="${escapeHtml(result.name)}のイメージ" />
          <span class="image-zoom-hint">画像をタップして拡大</span>
        </button>
        <p class="result-description">${escapeHtml(result.description)}</p>
        <div class="result-actions">
          <button class="secondary-button" type="button" data-action="restart">もう一度診断する</button>
          <a class="share-button" href="${shareUrl}" target="_blank" rel="noopener noreferrer">Xでシェア</a>
        </div>
      </article>
    `;

    screen.querySelector("[data-action='restart']").addEventListener("click", renderStart);
    screen.querySelector("[data-action='zoom-image']").addEventListener("click", () => {
      openImageModal(`./public/images/${typeId}.jpg`, `${result.name}のイメージ`);
    });
  }

  function openImageModal(src, alt) {
    closeImageModal();

    const modal = document.createElement("div");
    modal.className = "image-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "診断結果画像の拡大表示");
    modal.innerHTML = `
      <button class="image-modal-backdrop" type="button" data-action="close-modal" aria-label="拡大表示を閉じる"></button>
      <div class="image-modal-content">
        <button class="image-modal-close" type="button" data-action="close-modal" aria-label="閉じる">×</button>
        <img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" />
      </div>
    `;

    document.body.appendChild(modal);
    document.body.classList.add("modal-open");
    modal.querySelectorAll("[data-action='close-modal']").forEach((button) => {
      button.addEventListener("click", closeImageModal);
    });
    modal.querySelector(".image-modal-close").focus();
  }

  function closeImageModal() {
    const modal = document.querySelector(".image-modal");
    if (!modal) {
      return;
    }

    modal.remove();
    document.body.classList.remove("modal-open");
  }

  function handleKeydown(event) {
    if (event.key === "Escape") {
      closeImageModal();
    }
  }

  function determineType() {
    return axes
      .map(([left, right]) => (state.scores[left] >= state.scores[right] ? left : right))
      .join("");
  }

  function createShareUrl(text) {
    const pageUrl = window.location.href.split("#")[0];
    const params = new URLSearchParams({ text, url: pageUrl });
    return `https://twitter.com/intent/tweet?${params.toString()}`;
  }

  function renderError(message) {
    progressArea.hidden = true;
    screen.innerHTML = `<p class="error-message">${escapeHtml(message)}</p>`;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }
})();
