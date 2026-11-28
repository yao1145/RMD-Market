import { defineLocalComponent } from 'reactive-md/sdk';

/**
 * `<cattca>`: a container whose raw body is a Cattca script rendered as an
 * interactive novel. The manifest stays plain JSON data; the React
 * implementation and the safe interpreter live next to it.
 */
export const cattca = defineLocalComponent({
  id: 'example/cattca',
  name: 'cattca',
  version: '1.1.0',
  protocol: 'reactive-md-component/v1',
  form: 'container',
  props: {
    label: { kind: 'string', default: '互动小说' },
    height: {
      kind: 'number',
      dynamic: true,
      default: 420,
      integer: true,
      min: 200,
      max: 900,
      description: {
        en: 'Maximum transcript height in pixels.',
        zh: '正文区域的最高高度（像素）。',
      },
    },
    debug: {
      kind: 'boolean',
      dynamic: true,
      default: false,
      description: {
        en: 'Show variables and interpreter logs below the story.',
        zh: '在故事下方显示变量与解释器日志。',
      },
    },
    disabled: {
      kind: 'boolean',
      dynamic: true,
      default: false,
    },
  },
  structure: { rule: 'raw-body', label: 'none' },
  capabilities: { interactive: true, static: true, ssr: true, offline: true },
  authoring: {
    title: { en: 'Cattca story', zh: 'Cattca 互动小说' },
    description: {
      en: 'Play an interactive story written directly in Cattca command syntax inside the component body.',
      zh: '在组件正文中直接编写 Cattca 命令，播放互动小说。',
    },
    category: 'interactive',
    insertText: `<cattca label="互动小说">
你站在一扇门前。
</let 尝试次数 = 0; label 门口;/>
你要怎么做？
</input case:
  '推门' -> goto 推门:
  '离开' -> goto 离开;
/>
</label 推门; set 尝试次数 = 尝试次数 + 1;
if 尝试次数 > 2 -> goto 放弃/>
门纹丝不动。
</goto 门口;/>
</label 放弃/>
你放弃了，转身离开。
</exit/>
</label 离开/>
你离开了。
</exit/>
</cattca>`,
  },
  styles: ['example/cattca.css'],
});
