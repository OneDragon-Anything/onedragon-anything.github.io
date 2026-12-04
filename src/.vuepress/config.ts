import {defineUserConfig} from "vuepress";
import { viteBundler } from "@vuepress/bundler-vite";
import {googleAnalyticsPlugin} from '@vuepress/plugin-google-analytics'

import theme from "./theme.js";

// 图标离线打包时会无条件引入品牌图标集，本站没用到，替换成空模块省掉 234K(gzip)
const skipFontawesomeBrands = {
  name: "onedragon-skip-fontawesome-brands",
  enforce: "pre",
  resolveId(id: string) {
    if (/free-brands-svg-icons[\\/]index\.mjs$/.test(id)) return "\0empty-fontawesome-brands";
  },
  load(id: string) {
    if (id === "\0empty-fontawesome-brands") return "export const fab = {};";
  },
};

const zhLocale = {
  lang: "zh-CN",
  title: "一条龙小助手",
};

export default defineUserConfig({
  base: "/",

  bundler: viteBundler({
    viteOptions: {
      plugins: [skipFontawesomeBrands],
      css: {
        preprocessorOptions: {
          scss: {
            silenceDeprecations: ["if-function"],
          },
          sass: {
            silenceDeprecations: ["if-function"],
          },
        },
      },
    },
    vuePluginOptions: {
      template: {
        compilerOptions: {
          isCustomElement: (tag) => tag === "font",
        },
      },
    },
  }),

  locales: {
    "/": zhLocale,
  },

  theme,

  plugins: [
    googleAnalyticsPlugin({
      id: "G-95Y9L1MPG1",
    }),
  ],
  // Enable it with pwa
  // shouldPrefetch: false,
});
