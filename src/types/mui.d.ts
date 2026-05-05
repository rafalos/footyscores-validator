import '@mui/x-data-grid';

declare module '@mui/x-data-grid' {
  interface NoRowsOverlayPropsOverrides {
    onLoadSchedule: () => void;
  }

  interface ToolbarPropsOverrides {
    onExportJson: () => void;
  }
}
