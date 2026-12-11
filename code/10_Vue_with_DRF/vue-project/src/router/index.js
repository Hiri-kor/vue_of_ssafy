// router/index.js

import { createRouter, createWebHistory } from 'vue-router'
import ArticleView from '@/views/ArticleView.vue'
import DetailView from '@/views/DetailView.vue'
import CreateView from '@/views/CreateView.vue'
import SignUpView from '@/views/SignUpView.vue'
import LogInView from '@/views/LogInView.vue'
import { useAccountStore } from '@/stores/accounts'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'ArticleView',
      component: ArticleView
    },
    {
      path: '/articles/:id',
      name: 'DetailView',
      component: DetailView
    },
    {
      path: '/create',
      name: 'CreateView',
      component: CreateView
    },
    {
      path: '/signup',
      name: 'SignUpView',
      component: SignUpView
    },
    {
      path: '/login',
      name: 'LogInView',
      component: LogInView
    },
  ]
})

export default router

router.beforeEach((to, from) => {
  const accountStore = useAccountStore()

  // 게시글 목록에 로그인 안한 사용자 가려고함
  if (to.name === 'ArticleView' && !accountStore.isLogin) {
    window.alert('로그인 필요!!!!')
    return { name: 'LogInView' }
  }
  // 로그인 한 사용자가 회원가입 / 로그인 접근 시도
  if ((to.name === 'SignUpView' || to.name === 'LogInView')
     && accountStore.isLogin) {
    window.alert('이미 로그인 했어')
    return { name: 'ArticleView' }
  }
})
