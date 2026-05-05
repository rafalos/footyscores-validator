export const getTimestamp = () =>
  new Date().toISOString().replace(/[:.]/g, '-').replace('T', '-').slice(0, 19);
