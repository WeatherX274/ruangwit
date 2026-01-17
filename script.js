// Mock AI Math Solver Logic
const solveProblem = async (problem) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Simple mock logic for demonstration
            let steps = [];
            let answer = "";

            if (problem.includes("2x + 5 = 15") || problem.includes("2x+5=15")) {
                steps = [
                    "ย้าย 5 ไปด้านขวา: 2x = 15 - 5",
                    "คำนวณผลลบ: 2x = 10",
                    "หารทั้งสองข้างด้วย 2: x = 10 / 2",
                    "คำตอบสุดท้าย: x = 5"
                ];
                answer = "x = 5";
            } else if (problem.match(/[\d\+\-\*\/]/)) {
                // Basic calculator fallback
                try {
                    // Note: eval is used here simply for a standalone mock demo. 
                    // In a real app, use a safe math parser.
                    const result = eval(problem);
                    steps = [
                        "วิเคราะห์สมการพื้นฐาน",
                        `คำนวณค่า: ${problem}`,
                        `ผลลัพธ์: ${result}`
                    ];
                    answer = result.toString();
                } catch (e) {
                    steps = ["ขออภัย ไม่สามารถวิเคราะห์สมการนี้ได้", "โปรดตรวจสอบรูปแบบสมการ"];
                    answer = "Error";
                }
            } else {
                steps = [
                    "AI กำลังวิเคราะห์โครงสร้างสมการ...",
                    "ระบุตัวแปรและค่าคงที่...",
                    "ไม่พบรูปแบบที่ตรงกันในฐานข้อมูลตัวอย่าง"
                ];
                answer = "Coming Soon";
            }
            resolve({ steps, answer });
        }, 1500); // Simulate processing time
    });
};

document.addEventListener('DOMContentLoaded', () => {
    const inputArea = document.getElementById('math-input');
    const solveBtn = document.getElementById('solve-btn');
    const resultSection = document.getElementById('result-section');
    const stepsContainer = document.getElementById('steps-container');
    const finalAnswer = document.getElementById('final-answer');
    const loadingState = document.getElementById('loading-state');
    const initialState = document.getElementById('initial-state');

    // Auto-resize textarea
    inputArea.addEventListener('input', function () {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });

    solveBtn.addEventListener('click', async () => {
        const problem = inputArea.value.trim();
        if (!problem) return;

        // UI State: Loading
        solveBtn.disabled = true;
        solveBtn.innerHTML = `<i data-lucide="loader-2" class="animate-spin mr-2"></i> กำลังคิด...`;
        lucide.createIcons();

        initialState.classList.add('hidden');
        resultSection.classList.add('hidden');
        loadingState.classList.remove('hidden');

        // Process
        const result = await solveProblem(problem);

        // UI State: Result
        loadingState.classList.add('hidden');
        resultSection.classList.remove('hidden');

        // Render Steps
        stepsContainer.innerHTML = result.steps.map((step, index) => `
            <div class="flex items-start space-x-3 text-slate-300 fade-in-up" style="animation-delay: ${index * 100}ms">
                <div class="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-bold mt-0.5">
                    ${index + 1}
                </div>
                <p>${step}</p>
            </div>
        `).join('');

        // Render Answer
        finalAnswer.textContent = result.answer;

        // Reset Button
        solveBtn.disabled = false;
        solveBtn.innerHTML = `<i data-lucide="sparkles" class="mr-2"></i> หาคำตอบ`;
        lucide.createIcons();
    });

    // Initialize Icons
    lucide.createIcons();
});
