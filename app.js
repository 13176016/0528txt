document.addEventListener('DOMContentLoaded', () => {
    initCalculator();
    initSimulator();
    initCopyButtons();
    initTiltEffect();
});

// --- Calculator Logic ---
function initCalculator() {
    const slider = document.getElementById('hours-slider');
    const display = document.getElementById('hours-display');
    const monthlyWaste = document.getElementById('monthly-waste');

    slider.addEventListener('input', (e) => {
        const val = e.target.value;
        display.textContent = `${val} 小時`;
        monthlyWaste.textContent = val * 20; // 假設每月 20 個工作日
    });
}

// --- Simulator Logic ---
const workflows = {
    engineer: [
        { id: 1, name: '需求對焦', role: 'PM', thought: '分析當前產品亮點，定義核心架構...' },
        { id: 2, name: '模組編程', role: 'Engineer', thought: '使用 Vanilla JS 實作 EventEmitter 解耦組件...' },
        { id: 3, name: '架構審查', role: 'Inspector', thought: '檢查 SOLID 原則，確認無記憶體洩漏風險...' },
        { id: 4, name: '驗證上線', role: 'HeavyUser', thought: '模擬 1000 次併發點擊，UX 表現流暢...' }
    ],
    accountant: [
        { id: 1, name: '單據掃描', role: 'Agent', thought: 'OCR 辨識中...' },
        { id: 2, name: '分類對帳', role: 'Agent', thought: '自動匹配科目...' },
        { id: 3, name: '異常回報', role: 'Agent', thought: '發現重複報銷單據...' },
        { id: 4, name: '報表生成', role: 'Agent', thought: '生成月度財務總表...' }
    ],
    lawyer: [
        { id: 1, name: '法條檢索', role: 'Agent', thought: '搜尋最新智財權規範...' },
        { id: 2, name: '條款比對', role: 'Agent', thought: '偵測合約風險點 7 處...' },
        { id: 3, name: '修改建議', role: 'Agent', thought: '調整第三條賠償上限...' },
        { id: 4, name: '最終定稿', role: 'Agent', thought: '生成法律意見書...' }
    ],
    researcher: [
        { id: 1, name: '主題鎖定', role: 'Agent', thought: '定位量子運算發展趨勢...' },
        { id: 2, name: '文獻蒐集', role: 'Agent', thought: '抓取 Arxiv 最新論文...' },
        { id: 3, name: '數據摘要', role: 'Agent', thought: '摘要 50 篇論文核心觀點...' },
        { id: 4, name: '趨勢預測', role: 'Agent', thought: '預測 2027 年關鍵技術節點...' }
    ]
};

function initSimulator() {
    const nodesG = document.getElementById('nodes');
    const connectionsG = document.getElementById('connections');
    const consoleOutput = document.getElementById('console-output');
    const startBtn = document.getElementById('start-sim');
    const statusText = document.getElementById('sim-status');
    const roleBtns = document.querySelectorAll('.role-btn');

    let currentRole = 'engineer';
    let isRunning = false;

    // Switch Role
    roleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (isRunning) return;
            roleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentRole = btn.dataset.role;
            drawNodes();
        });
    });

    function drawNodes() {
        nodesG.innerHTML = '';
        connectionsG.innerHTML = '';
        const steps = workflows[currentRole];
        const width = 800;
        const spacing = width / (steps.length + 1);

        steps.forEach((step, i) => {
            const x = spacing * (i + 1);
            const y = 200;

            // Draw Path
            if (i < steps.length - 1) {
                const nextX = spacing * (i + 2);
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', x);
                line.setAttribute('y1', y);
                line.setAttribute('x2', nextX);
                line.setAttribute('y2', y);
                line.setAttribute('stroke', 'rgba(255,255,255,0.1)');
                line.setAttribute('stroke-width', '2');
                line.id = `path-${i}`;
                connectionsG.appendChild(line);
            }

            // Draw Node
            const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', x);
            circle.setAttribute('cy', y);
            circle.setAttribute('r', '30');
            circle.classList.add('node-circle');
            circle.id = `node-${i}`;

            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('x', x);
            text.setAttribute('y', y + 50);
            text.classList.add('node-text');
            text.textContent = step.name;

            g.appendChild(circle);
            g.appendChild(text);
            nodesG.appendChild(g);
        });
    }

    async function runSimulation() {
        if (isRunning) return;
        isRunning = true;
        startBtn.disabled = true;
        consoleOutput.innerHTML = '';
        
        const steps = workflows[currentRole];
        for (let i = 0; i < steps.length; i++) {
            const step = steps[i];
            
            // Activate Node
            document.getElementById(`node-${i}`).classList.add('active');
            statusText.textContent = `正在執行: ${step.name}...`;

            // Print to Console
            printConsole(`[System] ${step.role} 正在介入...`, 'line');
            await sleep(500);
            printConsole(`> 🧠 ${step.thought}`, 'thought');
            await sleep(1000);

            // Activate Path
            if (i < steps.length - 1) {
                const path = document.getElementById(`path-${i}`);
                path.setAttribute('stroke', 'url(#laserGrad)');
                path.classList.add('laser-flow');
                await sleep(500);
            }
        }

        statusText.textContent = '任務完成！';
        showResult(steps);
        isRunning = false;
        startBtn.disabled = false;
    }

    function printConsole(text, className) {
        const div = document.createElement('div');
        div.className = className;
        div.textContent = text;
        consoleOutput.appendChild(div);
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
    }

    startBtn.addEventListener('click', runSimulation);
    drawNodes();
}

function showResult(steps) {
    const modal = document.getElementById('result-modal');
    const jsonDisplay = document.getElementById('modal-json');
    const result = {
        status: "success",
        timestamp: new Date().toISOString(),
        workflow: steps.map(s => s.name),
        performance: "O(1) Efficiency"
    };
    jsonDisplay.textContent = JSON.stringify(result, null, 2);
    modal.style.display = 'flex';
}

document.querySelector('.close-modal').addEventListener('click', () => {
    document.getElementById('result-modal').style.display = 'none';
});

// --- Utilities ---
function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

function initCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.dataset.target;
            const text = document.getElementById(targetId).textContent;
            navigator.clipboard.writeText(text).then(() => {
                const originalText = btn.textContent;
                btn.textContent = '已複製！';
                setTimeout(() => btn.textContent = originalText, 2000);
            });
        });
    });
}

function initTiltEffect() {
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale(1)`;
        });
    });
}
