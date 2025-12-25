document.addEventListener('DOMContentLoaded', () => {
    // 模拟 AI 工具数据
    const tools = [
        {
            name: 'ChatGPT',
            description: 'OpenAI 开发的强大语言模型，能够进行对话、写作、编程等多种任务。',
            category: '聊天助手',
            url: 'https://chat.openai.com',
            icon: '🤖'
        },
        {
            name: 'Midjourney',
            description: '高质量的 AI 图像生成工具，通过 Discord 生成艺术感极强的图片。',
            category: '图像生成',
            url: 'https://www.midjourney.com',
            icon: '🎨'
        },
        {
            name: 'Notion AI',
            description: '集成在 Notion 中的 AI 写作助手，帮助你更高效地记笔记和写作。',
            category: '生产力',
            url: 'https://www.notion.so',
            icon: '📝'
        },
        {
            name: 'Stable Diffusion',
            description: '开源的图像生成模型，可以在本地运行，生成高质量的图像。',
            category: '图像生成',
            url: 'https://stability.ai',
            icon: '🖼️'
        },
        {
            name: 'GitHub Copilot',
            description: 'AI 编程助手，帮助开发者更快地编写代码，减少错误。',
            category: '编程开发',
            url: 'https://github.com/features/copilot',
            icon: '💻'
        },
        {
            name: 'Runway',
            description: '专业的 AI 视频编辑和生成工具，提供多种创意功能。',
            category: '视频制作',
            url: 'https://runwayml.com',
            icon: '🎬'
        },
        {
            name: 'Jasper',
            description: '专为营销人员设计的 AI 写作工具，生成广告文案、博客文章等。',
            category: '写作助手',
            url: 'https://www.jasper.ai',
            icon: '✍️'
        },
        {
            name: 'Claude',
            description: 'Anthropic 开发的 AI 助手，以安全、有用和诚实为特点。',
            category: '聊天助手',
            url: 'https://claude.ai',
            icon: '🧠'
        },
        {
            name: 'Suno',
            description: '强大的 AI 音乐生成工具，可以创作出完整的人声歌曲。',
            category: '音频音乐',
            url: 'https://suno.com',
            icon: '🎵'
        },
        {
            name: 'Gamma',
            description: 'AI 驱动的演示文稿生成工具，一键生成精美的 PPT。',
            category: '生产力',
            url: 'https://gamma.app',
            icon: '📊'
        },
        {
            name: 'Copy.ai',
            description: '帮助企业生成高质量的营销文案和内容的 AI 工具。',
            category: '写作助手',
            url: 'https://www.copy.ai',
            icon: '📄'
        },
        {
            name: 'Leonardo.ai',
            description: '专为游戏资产设计优化的 AI 绘图平台。',
            category: '图像生成',
            url: 'https://leonardo.ai',
            icon: '🎮'
        }
    ];

    const toolsGrid = document.getElementById('toolsGrid');
    const searchInput = document.getElementById('searchInput');
    const categoryContainer = document.getElementById('categoryContainer');
    const noResults = document.getElementById('noResults');

    let currentCategory = 'all';
    let searchQuery = '';

    // 初始化
    init();

    function init() {
        renderCategories();
        renderTools();
        setupEventListeners();
    }

    // 渲染分类按钮
    function renderCategories() {
        const categories = ['all', ...new Set(tools.map(tool => tool.category))];
        
        // 保留第一个 "全部" 按钮，移除其他现有的
        const allBtn = categoryContainer.querySelector('[data-category="all"]');
        categoryContainer.innerHTML = '';
        categoryContainer.appendChild(allBtn);

        categories.slice(1).forEach(category => {
            const btn = document.createElement('button');
            btn.className = 'category-btn';
            btn.textContent = category;
            btn.dataset.category = category;
            categoryContainer.appendChild(btn);
        });
    }

    // 渲染工具卡片
    function renderTools() {
        toolsGrid.innerHTML = '';
        
        const filteredTools = tools.filter(tool => {
            const matchesCategory = currentCategory === 'all' || tool.category === currentCategory;
            const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                 tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                 tool.category.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });

        if (filteredTools.length === 0) {
            noResults.style.display = 'block';
        } else {
            noResults.style.display = 'none';
            filteredTools.forEach(tool => {
                const card = createToolCard(tool);
                toolsGrid.appendChild(card);
            });
        }
    }

    // 创建单个工具卡片 HTML
    function createToolCard(tool) {
        const div = document.createElement('div');
        div.className = 'tool-card';
        div.innerHTML = `
            <div class="tool-header">
                <div class="tool-icon">${tool.icon}</div>
                <div class="tool-info">
                    <h3>${tool.name}</h3>
                    <span class="tool-tag">${tool.category}</span>
                </div>
            </div>
            <p class="tool-desc">${tool.description}</p>
            <div class="tool-footer">
                <a href="${tool.url}" target="_blank" class="visit-btn">
                    访问网站 <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
            </div>
        `;
        return div;
    }

    // 设置事件监听
    function setupEventListeners() {
        // 搜索功能
        searchInput.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderTools();
        });

        // 分类筛选
        categoryContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('category-btn')) {
                // 更新激活状态
                document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
                
                // 更新分类并重新渲染
                currentCategory = e.target.dataset.category;
                renderTools();
            }
        });
    }
});