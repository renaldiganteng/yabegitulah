import { mount } from '@vue/test-utils'
import HelloWorld from '../HelloWorld.vue'

describe('HelloWorld', () => {
  it('renders props.msg when passed', () => {
    const msg = 'Hello Jest'
    const wrapper = mount(HelloWorld, {
      props: { msg },
    })

    expect(wrapper.text()).toContain(msg)
  })
})
