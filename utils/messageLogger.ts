export default function messageLogger(message: string, error?: string) {
  // eslint-disable-next-line no-console
  console.error(`[ERROR NAME] ${message}`);
  // eslint-disable-next-line no-console
  console.error(`[ERROR MESSAGE] ${error}`);
}
