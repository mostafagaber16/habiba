const container = document.getElementById('heart-container');
const wordsCount = 100; // عدد الجمل

for (let i = 0; i < wordsCount; i++) {
    const word = document.createElement('div');
    word.className = 'love-word';
    word.innerText = 'I love you';

    // معادلة رسم القلب الرياضية
    // t بيمثل الزاوية من 0 لـ 2 باي
    const t = (i / wordsCount) * 2 * Math.PI;
    
    // معادلة X و Y لشكل القلب
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));

    // تحجيم وتوسيط القلب في الشاشة
    const posX = x * 15 + 300; 
    const posY = y * 15 + 300;

    word.style.left = `${posX}px`;
    word.style.top = `${posY}px`;

    // تأخير عشوائي للحركة عشان ميبدأوش كلهم مع بعض
    word.style.animationDelay = `${Math.random() * 4}s`;

    container.appendChild(word);
}