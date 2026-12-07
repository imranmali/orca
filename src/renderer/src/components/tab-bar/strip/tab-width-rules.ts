// Shared overflow floor; keep min-w-[88px] below and tab-strip-window.ts stride in sync.
export const TAB_PILL_MIN_WIDTH_PX = 88

// Why: an equal shrink basis lets wide pills yield space before short titles truncate. The
// intrinsic cap keeps pills content-sized, with the child cap limiting even the widest pill.
export const TAB_CONTAINER_WIDTH_CLASSES =
  'min-w-[88px] max-w-max flex-[0_1_220px] [&>*]:max-w-[220px]'

// Reserve a stable editing width during inline rename without measuring or storing layout in React.
export const TAB_RENAME_WIDTH_CLASSES =
  'has-[[data-tab-rename-input]]:w-[220px] has-[[data-tab-rename-input]]:max-w-[220px] has-[[data-tab-rename-input]]:flex-none'

export const TAB_LABEL_WIDTH_CLASSES = 'tab-label min-w-0 flex-1 truncate'
