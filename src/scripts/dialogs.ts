/**
 * Opens a <dialog> from any button with data-dialog-open="<dialog id>".
 * Closes on its close button or a click on the backdrop.
 */
export function wireDialogs() {
  document.querySelectorAll<HTMLElement>('[data-dialog-open]').forEach((btn) => {
    const dlg = document.getElementById(btn.dataset.dialogOpen!) as HTMLDialogElement | null;
    if (!dlg) return;
    btn.addEventListener('click', () => {
      dlg.showModal();
      document.documentElement.style.overflow = 'hidden';
    });
  });
  document.querySelectorAll<HTMLDialogElement>('dialog.snack-dialog').forEach((dlg) => {
    dlg.querySelector('[data-dialog-close]')?.addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) dlg.close(); // backdrop
    });
    dlg.addEventListener('close', () => (document.documentElement.style.overflow = ''));
  });
}
