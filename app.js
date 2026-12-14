document.addEventListener('DOMContentLoaded', () => {
    // === 1. 导航菜单折叠逻辑 (对应 375px 演示) ===
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // === 2. 暗黑模式切换 ===
    const themeToggle = document.getElementById('themeToggle');
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
    });

    // === 3. 问候语切换 ===
    const greetings = ["你好！", "Hello!", "안녕하세요!", "欢迎光临！"];
    let greetIndex = 0;
    document.getElementById('changeGreetingBtn').addEventListener('click', () => {
        greetIndex = (greetIndex + 1) % greetings.length;
        document.getElementById('greeting').innerText = greetings[greetIndex];
    });

    // === 4. 点击计数 ===
    let clickCount = localStorage.getItem('clickCount') ? parseInt(localStorage.getItem('clickCount')) : 0;
    const clickSpan = document.getElementById('clickCount');
    clickSpan.innerText = clickCount;
    
    document.getElementById('home').addEventListener('click', () => {
        clickCount++;
        clickSpan.innerText = clickCount;
        localStorage.setItem('clickCount', clickCount);
    });

     // === 5. 留言板 CRUD 逻辑 (使用 localStorage 模拟) ===
    let messages = JSON.parse(localStorage.getItem('messages')) || [];
    let editId = null; // 记录当前正在修改的ID

    const messageList = document.getElementById('messageList');
    const messageInput = document.getElementById('messageInput');
    const submitBtn = document.getElementById('submitBtn');
    const editIdInput = document.getElementById('editId');

    // 渲染列表
    function renderMessages(filterId = null) {
        messageList.innerHTML = '';
        let filteredMessages = messages;
        
        if (filterId) {
            filteredMessages = messages.filter(m => m.id === filterId);
            if(filteredMessages.length === 0) {
                messageList.innerHTML = '<li>未找到该编号的留言</li>';
                return;
            }
        }

        filteredMessages.forEach(msg => {
            const li = document.createElement('li');
            li.innerHTML = `
                <div class="msg-info">
                    <span class="msg-id">编号: ${msg.id}</span>
                    <span>${msg.text}</span>
                </div>
                <div class="msg-actions">
                    <button class="edit-btn" onclick="editMessage(${msg.id})">修改</button>
                    <button class="delete-btn" onclick="deleteMessage(${msg.id})">删除</button>
                </div>
            `;
            messageList.appendChild(li);
        });
    }

    // 提交(新增/修改)
    submitBtn.addEventListener('click', () => {
        const text = messageInput.value.trim();
        if (!text) return alert("留言不能为空");

        if (editId) {
            // 修改模式
            const index = messages.findIndex(m => m.id === editId);
            messages[index].text = text;
            editId = null; // 重置
            submitBtn.innerText = "发布留言";
            messageInput.value = ''; // 清空
        } else {
            // 新增模式 (使用时间戳作为唯一ID)
            const newMsg = {
                id: Date.now(), 
                text: text
            };
            messages.push(newMsg);
            messageInput.value = '';
        }

        localStorage.setItem('messages', JSON.stringify(messages));
        renderMessages(); // 刷新列表 (视频要求: 刷新页面找到相同消息)
    });

    // 全局函数：修改 (为了让 onclick 能调用)
    window.editMessage = function(id) {
        const msg = messages.find(m => m.id === id);
        if (msg) {
            messageInput.value = msg.text;
            editId = id;
            submitBtn.innerText = "保存修改";
        }
    };

    // 全局函数：删除 (带确认)
    window.deleteMessage = function(id) {
        // 视频要求: 显示删除确认
        if (confirm(`确定要删除编号为 ${id} 的留言吗？`)) {
            messages = messages.filter(m => m.id !== id);
            localStorage.setItem('messages', JSON.stringify(messages));
            renderMessages();
        }
    };

    // 按ID查询
    document.getElementById('searchBtn').addEventListener('click', () => {
        const searchId = parseInt(document.getElementById('searchId').value);
        if(searchId) {
            renderMessages(searchId);
        } else {
            alert("请输入要查询的数字编号");
        }
    });

    // 清除查询，显示全部
    document.getElementById('clearSearchBtn').addEventListener('click', () => {
        document.getElementById('searchId').value = '';
        renderMessages();
    });

    // 初始化页面时渲染一次
    renderMessages();
});