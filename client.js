// dsh-no-preview-badge v2 — 隐藏 DSH 首页 Logo 旁的“预览版”小标。
//
// 适配说明（对照 DeepSeek 官方 0.3.x）：
// - 小标位于 @deepseek-ai/dsh-client-ui-conversation：
//     <span class="<hash>_previewBadge">预览版</span>
//   类名带随构建变化的哈希前缀（如 pXSMma_），因此只用
//   [class*="previewBadge"] 匹配，不绑定完整类名。
// - 再叠加“文本恰好是预览版 / Preview 的短标签”兜底，防止官方改类名语义。
// - 用 MutationObserver 兜底 React 异步渲染，卸载时一并清理，恢复原样。
//
// 注：官方的“预览版说明”欢迎弹窗只在首次启动时出现，那时插件尚未安装，
// 之后不会再弹出，因此无需在本插件中处理。

const BADGE_SELECTOR = '[class*="previewBadge"]';

function hideStyle() {
  const style = document.createElement('style');
  style.dataset.dshNoPreviewBadge = '';
  // 小标：类名匹配 + data 标记（文本兜底时打上）。
  style.textContent = `
    ${BADGE_SELECTOR}{display:none!important}
    [data-dsh-npb-badge]{display:none!important}
  `;
  (document.head || document.documentElement).append(style);
  return style;
}

// 文本兜底：命中“内容就是‘预览版 / Preview’、且没有子元素”的短标签。
function looksLikeBadge(el) {
  if (!(el instanceof HTMLElement)) return false;
  if (el.children.length > 0) return false;
  const text = (el.textContent || '').trim();
  return text === '预览版' || text === 'Preview' || text === 'Preview version';
}

function markBadges(root = document) {
  root.querySelectorAll(BADGE_SELECTOR).forEach((el) => {
    el.dataset.dshNpbBadge = '1';
  });
  if (root instanceof HTMLElement && looksLikeBadge(root)) {
    root.dataset.dshNpbBadge = '1';
  }
  if (root.querySelectorAll) {
    root.querySelectorAll('span').forEach((el) => {
      if (looksLikeBadge(el)) el.dataset.dshNpbBadge = '1';
    });
  }
}

window.__ModuleLoader__.load({
  id: 'dsh-no-preview-badge',
  factory() {
    return {
      apply(ctx) {
        ctx.effect(() => {
          const style = hideStyle();
          const body = document.body || document.documentElement;

          markBadges(document);

          const observer = new MutationObserver((mutations) => {
            for (const mutation of mutations) {
              for (const node of mutation.addedNodes) {
                if (node.nodeType !== Node.ELEMENT_NODE) continue;
                markBadges(node);
              }
            }
          });
          observer.observe(body, { childList: true, subtree: true });

          return () => {
            observer.disconnect();
            style.remove();
            document.querySelectorAll('[data-dsh-npb-badge]').forEach((el) => {
              delete el.dataset.dshNpbBadge;
            });
          };
        });
      },
    };
  },
});
