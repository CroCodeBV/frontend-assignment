import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import Button from './Button.vue';

describe('Button', () => {
  it('renders with default type="button"', () => {
    const wrapper = mount(Button, {
      props: { label: 'Click me' },
    });
    const btn = wrapper.find('button');
    expect(btn.exists()).toBe(true);
    expect(btn.attributes('type')).toBe('button');
  });

  it('renders label text', () => {
    const wrapper = mount(Button, {
      props: { label: 'Save' },
    });
    expect(wrapper.text()).toContain('Save');
  });

  it('emits click when clicked', async () => {
    const wrapper = mount(Button, {
      props: { label: 'Submit' },
    });
    await wrapper.find('button').trigger('click');
    expect(wrapper.emitted('click')).toHaveLength(1);
  });

  it('does not emit click when disabled', async () => {
    const wrapper = mount(Button, {
      props: { label: 'Submit', disabled: true },
    });
    await wrapper.find('button').trigger('click');
    expect(wrapper.emitted('click')).toBeUndefined();
  });

  it('applies disabled attribute when disabled prop is true', () => {
    const wrapper = mount(Button, {
      props: { label: 'Save', disabled: true },
    });
    expect(wrapper.find('button').attributes('disabled')).toBeDefined();
  });

  it('does not show label when loading is true', () => {
    const wrapper = mount(Button, {
      props: { label: 'Save', loading: true },
      global: {
        stubs: {
          LoadingSpinner: { template: '<span data-testid="spinner">…</span>' },
        },
      },
    });
    expect(wrapper.text()).not.toContain('Save');
    expect(wrapper.find('[data-testid="spinner"]').exists()).toBe(true);
  });

  it('applies aria-label when provided', () => {
    const wrapper = mount(Button, {
      props: { label: 'Close', ariaLabel: 'Close dialog' },
    });
    expect(wrapper.find('button').attributes('aria-label')).toBe(
      'Close dialog'
    );
  });

  it('applies type="submit" when type prop is submit', () => {
    const wrapper = mount(Button, {
      props: { label: 'Submit', type: 'submit' },
    });
    expect(wrapper.find('button').attributes('type')).toBe('submit');
  });

  it('applies outline variant classes when variant is outline', () => {
    const wrapper = mount(Button, {
      props: { label: 'Cancel', variant: 'outline' },
    });
    const btn = wrapper.find('button');
    expect(btn.classes()).toContain('border');
    expect(btn.classes()).toContain('border-gray-300');
  });

  it('applies custom class from class prop', () => {
    const wrapper = mount(Button, {
      props: { label: 'OK', class: 'mt-4' },
    });
    expect(wrapper.find('button').classes()).toContain('mt-4');
  });
});
