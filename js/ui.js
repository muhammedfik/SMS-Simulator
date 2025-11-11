class UI {
    constructor() {
        this.messageGenerator = new MessageGenerator();
        this.currentNumber = null;
        this.initializeEventListeners();
        this.loadNumbers();
    }

    initializeEventListeners() {
        document.getElementById('sendButton').addEventListener('click', () => this.sendMessage());
        document.getElementById('messageInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });
    }

    loadNumbers() {
        const numbersGrid = document.getElementById('numbersGrid');
        const numbers = this.messageGenerator.generateRandomNumbers(8);
        
        numbersGrid.innerHTML = '';
        numbers.forEach(number => {
            const numberElement = document.createElement('div');
            numberElement.className = 'number-item';
            numberElement.textContent = number;
            numberElement.addEventListener('click', () => this.selectNumber(number));
            numbersGrid.appendChild(numberElement);
        });

        // اختيار أول رقم افتراضي
        if (numbers.length > 0) {
            this.selectNumber(numbers[0]);
        }
    }

    selectNumber(number) {
        this.currentNumber = number;
        
        // تحديث الواجهة
        document.querySelectorAll('.number-item').forEach(item => {
            item.classList.remove('active');
            if (item.textContent === number) {
                item.classList.add('active');
            }
        });

        document.getElementById('currentNumber').textContent = number;
        
        // مسح الرسائل القديمة وإضافة رسالة ترحيبية
        this.clearMessages();
        this.addMessage('مرحباً! هذا محاكي رسائل تعليمي.', 'received');
    }

    sendMessage() {
        const input = document.getElementById('messageInput');
        const message = input.value.trim();
        
        if (message && this.currentNumber) {
            this.addMessage(message, 'sent');
            input.value = '';
            
            // محاكاة رد بعد فترة
            setTimeout(() => {
                const randomMessage = this.messageGenerator.generateRandomMessage();
                this.addMessage(randomMessage, 'received');
            }, 1000 + Math.random() * 2000);
        }
    }

    addMessage(text, type) {
        const messagesContainer = document.getElementById('messagesContainer');
        const messageElement = document.createElement('div');
        messageElement.className = `message ${type}`;
        
        messageElement.innerHTML = `
            <div class="message-text">${text}</div>
            <div class="message-time">${this.messageGenerator.getCurrentTime()}</div>
        `;
        
        messagesContainer.appendChild(messageElement);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    clearMessages() {
        document.getElementById('messagesContainer').innerHTML = '';
    }
}