// 导航栏功能
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

// 移动端菜单切换
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// 点击导航链接后关闭移动端菜单
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // 导航栏高度
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// 滚动时导航栏样式
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.backgroundColor = 'rgba(10, 10, 10, 0.9)';
        navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
});

// 滚动动画
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 观察项目卡片
document.querySelectorAll('.project-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// 观察关于我区域
const aboutSection = document.querySelector('.about-content');
if (aboutSection) {
    aboutSection.style.opacity = '0';
    aboutSection.style.transform = 'translateY(30px)';
    aboutSection.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(aboutSection);
}

// 联系表单处理
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 获取表单数据
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };
        
        // 这里可以添加实际的表单提交逻辑
        // 例如发送到服务器或使用 EmailJS 等服务
        console.log('表单数据:', formData);
        
        // 显示成功消息
        alert('感谢您的消息！我会尽快回复您。');
        
        // 重置表单
        contactForm.reset();
    });
}

// 项目卡片悬停效果增强
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// 技能标签悬停效果
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
    });
    
    tag.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// 打字机动画效果
function typeWriter(element, text, speed = 100) {
    // 解析文本，分离HTML标签和纯文本
    const parts = [];
    let currentText = '';
    let i = 0;
    
    while (i < text.length) {
        if (text.substring(i).startsWith('<span class="highlight">')) {
            if (currentText) {
                parts.push({ type: 'text', content: currentText });
                currentText = '';
            }
            parts.push({ type: 'tag', content: '<span class="highlight">' });
            i += '<span class="highlight">'.length;
        } else if (text.substring(i).startsWith('</span>')) {
            if (currentText) {
                parts.push({ type: 'text', content: currentText });
                currentText = '';
            }
            parts.push({ type: 'tag', content: '</span>' });
            i += '</span>'.length;
        } else {
            currentText += text.charAt(i);
            i++;
        }
    }
    if (currentText) {
        parts.push({ type: 'text', content: currentText });
    }
    
    // 清空元素内容
    element.innerHTML = '';
    
    // 打字机效果
    let partIndex = 0;
    let charIndex = 0;
    
    function type() {
        if (partIndex < parts.length) {
            const part = parts[partIndex];
            
            if (part.type === 'tag') {
                // 直接插入HTML标签
                element.innerHTML += part.content;
                partIndex++;
                setTimeout(type, speed);
            } else {
                // 逐字符显示文本
                if (charIndex < part.content.length) {
                    element.innerHTML += part.content.charAt(charIndex);
                    charIndex++;
                    setTimeout(type, speed);
                } else {
                    charIndex = 0;
                    partIndex++;
                    setTimeout(type, speed);
                }
            }
        }
    }
    
    type();
}

// 页面加载完成后的动画
window.addEventListener('load', () => {
    // 淡入页面内容
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // 启动打字机动画
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.innerHTML;
        
        // 计算纯文本长度以确定动画时长
        const textLength = originalText.replace(/<[^>]*>/g, '').length;
        
        // 添加光标样式类
        heroTitle.classList.add('typing-cursor');
        
        // 延迟一点时间后开始打字机动画
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 80);
            
            // 动画完成后移除光标（文本长度 * 速度 + 额外延迟）
            setTimeout(() => {
                heroTitle.classList.remove('typing-cursor');
            }, textLength * 80 + 500);
        }, 500);
    }
});

// 活动导航链接高亮
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightActiveSection() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightActiveSection);

// 为活动链接添加样式
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--accent) !important;
    }
    .nav-link.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);


