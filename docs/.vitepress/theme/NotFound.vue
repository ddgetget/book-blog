<template>
  <div class="not-found-container">
    <div class="not-found-content">
      <div class="not-found-title">
        <span class="number">4</span>
        <div class="emoji">😢</div>
        <span class="number">4</span>
      </div>
      <h2 class="not-found-heading">页面不存在</h2>
      <p class="not-found-description">
        抱歉，您访问的页面可能已经被删除、移动或输入了错误的地址。
      </p>
      <div class="not-found-actions">
        <button class="btn btn-primary" @click="goHome">
          <span class="btn-icon">🏠</span>
          返回首页
        </button>
        <button class="btn btn-secondary" @click="goBack">
          <span class="btn-icon">↩️</span>
          返回上一页
        </button>
      </div>
      <div class="not-found-suggestions">
        <p class="suggestions-title">您可以尝试：</p>
        <ul class="suggestions-list">
          <li>检查输入的 URL 是否正确</li>
          <li>使用顶部导航菜单查找内容</li>
          <li>返回首页浏览最新内容</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vitepress'
const router = useRouter()

function goHome() {
  router.go('/')
}

function goBack() {
  router.go(-1)
}
</script>

<style scoped>
.not-found-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--vp-c-bg) 0%, var(--vp-c-bg-alt) 100%);
  padding: 2rem;
  font-family: var(--vp-font-family-base);
}

.not-found-content {
  text-align: center;
  max-width: 600px;
  background: var(--vp-c-bg);
  padding: 4rem 2rem;
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  border: 1px solid var(--vp-c-divider);
  animation: fadeInUp 0.8s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.not-found-title {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.not-found-title .number {
  font-size: 6rem;
  font-weight: 900;
  background: linear-gradient(135deg, var(--vp-c-brand) 0%, var(--vp-c-brand-dark) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.not-found-title .emoji {
  font-size: 4rem;
  animation: bounce 1.5s ease-in-out infinite;
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.not-found-heading {
  font-size: 2rem;
  font-weight: 700;
  color: var(--vp-c-text-1);
  margin-bottom: 1rem;
}

.not-found-description {
  font-size: 1.125rem;
  color: var(--vp-c-text-2);
  line-height: 1.6;
  margin-bottom: 2.5rem;
  padding: 0 1rem;
}

.not-found-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  text-decoration: none;
  font-family: var(--vp-font-family-base);
}

.btn-primary {
  background: linear-gradient(135deg, var(--vp-c-brand) 0%, var(--vp-c-brand-dark) 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

.btn-secondary {
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-1);
  border: 1px solid var(--vp-c-divider);
}

.btn-secondary:hover {
  background: var(--vp-c-divider);
  transform: translateY(-2px);
}

.btn-icon {
  font-size: 1.25rem;
}

.not-found-suggestions {
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 2rem;
}

.suggestions-title {
  font-size: 1rem;
  font-weight: 600;
  color: var(--vp-c-text-1);
  margin-bottom: 1rem;
}

.suggestions-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  align-items: center;
}

.suggestions-list li {
  font-size: 0.95rem;
  color: var(--vp-c-text-2);
  position: relative;
  padding-left: 1.5rem;
}

.suggestions-list li::before {
  content: "✨";
  position: absolute;
  left: 0;
  top: 0;
}

/* 响应式设计 */
@media (max-width: 640px) {
  .not-found-content {
    padding: 2.5rem 1.5rem;
    margin: 1rem;
  }
  
  .not-found-title .number {
    font-size: 4rem;
  }
  
  .not-found-title .emoji {
    font-size: 3rem;
  }
  
  .not-found-heading {
    font-size: 1.5rem;
  }
  
  .not-found-description {
    font-size: 1rem;
  }
  
  .not-found-actions {
    flex-direction: column;
    align-items: center;
  }
  
  .btn {
    width: 100%;
    justify-content: center;
  }
}
</style>