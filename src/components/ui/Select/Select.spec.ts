import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import { Select } from './index';

describe('Select', () => {
  it('renders options from string array', () => {
    const wrapper = mount(Select, {
      props: {
        options: ['a', 'b', 'c'],
        modelValue: 'b',
      },
    });
    const options = wrapper.findAll('option');
    expect(options).toHaveLength(3);
    expect(options.map((o) => o.text())).toEqual(['a', 'b', 'c']);
    expect(options.map((o) => o.attributes('value'))).toEqual(['a', 'b', 'c']);
  });

  it('renders options from object array with value and label', () => {
    const wrapper = mount(Select, {
      props: {
        options: [
          { value: '1', label: 'One' },
          { value: '2', label: 'Two' },
        ],
        modelValue: '1',
      },
    });
    const options = wrapper.findAll('option');
    expect(options[0].attributes('value')).toBe('1');
    expect(options[0].text()).toBe('One');
    expect(options[1].attributes('value')).toBe('2');
    expect(options[1].text()).toBe('Two');
  });

  it('uses valueKey and labelKey for custom object shape', () => {
    const wrapper = mount(Select, {
      props: {
        options: [
          { id: 'x', name: 'Option X' },
          { id: 'y', name: 'Option Y' },
        ],
        valueKey: 'id',
        labelKey: 'name',
        modelValue: 'x',
      },
    });
    const options = wrapper.findAll('option');
    expect(options[0].attributes('value')).toBe('x');
    expect(options[0].text()).toBe('Option X');
    expect(options[1].attributes('value')).toBe('y');
    expect(options[1].text()).toBe('Option Y');
  });

  it('updates modelValue when user selects another option', async () => {
    const wrapper = mount(Select, {
      props: {
        options: ['low', 'medium', 'high'],
        modelValue: 'low',
        'onUpdate:modelValue': (e: string) =>
          wrapper.setProps({ modelValue: e }),
      },
    });
    const select = wrapper.find('select');
    await select.setValue('high');
    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['high']);
  });

  it('has aria-label from label prop', () => {
    const wrapper = mount(Select, {
      props: {
        options: ['a'],
        modelValue: 'a',
        label: 'Priority',
      },
    });
    expect(wrapper.find('select').attributes('aria-label')).toBe('Priority');
  });

  it('applies w-full class when fullWidth is true', () => {
    const wrapper = mount(Select, {
      props: {
        options: ['a'],
        modelValue: 'a',
        fullWidth: true,
      },
    });
    expect(wrapper.find('select').classes()).toContain('w-full');
  });

  it('syncs select value with modelValue', () => {
    const wrapper = mount(Select, {
      props: {
        options: ['one', 'two', 'three'],
        modelValue: 'two',
      },
    });
    expect((wrapper.find('select').element as HTMLSelectElement).value).toBe(
      'two',
    );
  });
});
