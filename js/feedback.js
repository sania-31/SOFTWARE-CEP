// Bind to any #feedbackBtn on the page
document.addEventListener('click', (e) => {
  if (e.target.closest && e.target.closest('#feedbackBtn')) {
    Swal.fire({
      title: 'Send Feedback',
      input: 'textarea',
      inputPlaceholder: 'Describe the issue or suggestion...',
      showCancelButton: true,
      confirmButtonText: 'Send',
      preConfirm: async (message) => {
        if (!message) {
          Swal.showValidationMessage('Please enter feedback');
        } else {
          await fetch('http://localhost:5000/api/feedback', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ from: 'Admin', message })
          });
          return true;
        }
      }
    }).then((res) => {
      if (res.isConfirmed) Swal.fire({ icon: 'success', title: 'Feedback sent' });
    });
  }
});
