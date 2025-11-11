class MessageGenerator {
    constructor() {
        this.saudiPrefixes = ['50', '51', '52', '53', '54', '55', '56', '57', '58', '59'];
        this.sampleMessages = [
            "مرحبا اهلا بك في موقعنا",
            "كيف حالك اليوم؟",
            "هل تريد تجربة الموقع؟",
            "احذر فنحن في الجوار (Anonymous)",
            "نحن قادمون (Anonymous)",
            "شكراً لزيارتك الموقع",
            "لي استخدام خدماتنا عليك الدفع اولا",
            "حول المبلغ على موقع  (Anonymous)",
            "تم اكتشاف موقعك الحالي، مع تحياتنا (Anonymous)",
            "لقد تم اختراق جهازك اذا كنت لا تريد تسريب اي معلومات لك حساسه قم بالتواصل معنا نحن (Anonymous)"
        ];
    }

    generateRandomNumber() {
        const prefix = this.saudiPrefixes[Math.floor(Math.random() * this.saudiPrefixes.length)];
        const number = Math.floor(1000000 + Math.random() * 9000000);
        return `+966 ${prefix} ${number.toString().substring(0, 3)} ${number.toString().substring(3, 7)}`;
    }

    generateRandomMessage() {
        return this.sampleMessages[Math.floor(Math.random() * this.sampleMessages.length)];
    }

    generateRandomNumbers(count = 10) {
        const numbers = [];
        for (let i = 0; i < count; i++) {
            numbers.push(this.generateRandomNumber());
        }
        return numbers;
    }

    getCurrentTime() {
        return new Date().toLocaleTimeString('ar-SA', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });
    }
}