import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'issues',
      component: () => import('@/pages/IssuesListPage.vue'),
    },
  ],
});

export default router;
