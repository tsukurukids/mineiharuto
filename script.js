/* 1. スムーズスクロール: メニューを押した時に、見たい場所までスルスルと動くようにするよ */
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // リンクのいつもの動き（パッと切り替わるの）を止めるよ

        // 飛び先の名前（#introとか）を取得するよ
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        // 画面のどこまで動かせばいいか計算するよ（メニューの高さ分、少しずらすよ）
        const offsetTop = targetSection.offsetTop - 80;

        // 指定した場所まで、スムーズに画面を動かすよ
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    });
});

/* 2. メニューバーの変化: 画面を下にスクロールした時に、メニューに影をつけたり色を少し変えるよ */
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    // 50ピクセルより下にスクロールされたかな？
    if (window.scrollY > 50) {
        // スクロールされたら特別なクラス（影をつける設定）をつけるよ
        navbar.style.boxShadow = "0 5px 20px rgba(0, 0, 0, 0.1)";
        navbar.style.background = "rgba(255, 255, 255, 0.98)";
    } else {
        // 上に戻ったら影を消すよ
        navbar.style.boxShadow = "0 2px 10px rgba(0, 0, 0, 0.05)";
        navbar.style.background = "rgba(255, 255, 255, 0.95)";
    }
});

/* 3. 読み込みが終わった時のメッセージ: プログラムが動き出したことを確認するよ */
console.log("みやぎ原保育園のプログラムが動き出したよ！みんな元気かな？");
