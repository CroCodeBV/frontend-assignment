import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'issues',
      component: () => import('@/pages/IssuesListPage.vue'),
    },
    {
      path: '/issues/:id',
      name: 'issue-detail',
      component: () => import('@/pages/IssueDetailPage.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/pages/NotFoundPage.vue'),
    },
  ],
});

export default router;
