// OPAC site interactivity: mobile nav, donate form demo, basic validation
(function(){
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  if(navToggle){
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Set year
  const y = document.getElementById('year');
  if(y){ y.textContent = new Date().getFullYear(); }

  // Donate form: show 'Other amount' field when needed
  const amount = document.getElementById('amount');
  const otherRow = document.getElementById('otherRow');
  if(amount && otherRow){
    amount.addEventListener('change', () => {
      otherRow.style.display = (amount.value === 'Other') ? 'flex' : 'none';
    });
  }

  // Mailto fallback for invoice
  const mailto = document.getElementById('mailtoFallback');
  const form = document.getElementById('donateForm');

  function escapeForURI(str){
    return encodeURIComponent(str).replace(/%0A/g, '%0D%0A');
  }

  if(mailto && form){
    mailto.addEventListener('click', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email= document.getElementById('email').value.trim();
      const affiliation = document.getElementById('affiliation').value.trim();
      const amt = document.getElementById('amount').value.trim();
      const other = document.getElementById('otherAmount')?.value.trim() || '';
      const finalAmount = (amt==='Other' ? `$${other}` : amt) || 'N/A';
      const subject = `[OPAC] Invoice request`;
      const body =
        `Name: ${name}%0D%0AEmail: ${email}%0D%0AAffiliation: ${affiliation}%0D%0ARequested Amount: ${finalAmount}`;
      window.location.href = `mailto:opac@example.org?subject=${escapeForURI(subject)}&body=${body}`;
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const required = ['name','email','affiliation','amount'];
      let ok = true;
      required.forEach(id => {
        const el = document.getElementById(id);
        if(!el.value || (id==='email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value))){
          el.setAttribute('aria-invalid','true');
          el.style.borderColor = '#ff7480';
          ok = false;
        }else{
          el.removeAttribute('aria-invalid');
          el.style.borderColor = '';
        }
      });
      if(!ok){ alert('Please fill in the required fields.'); return; }
      if(amount.value === 'Other'){
        const other = document.getElementById('otherAmount').value;
        if(!other || Number(other) <= 0){ alert('Please enter a valid amount.'); return; }
      }
      alert('This demo does not process payments. Connect a processor (e.g., Anedot/Stripe) or use the invoice option.');
    });
  }
})();