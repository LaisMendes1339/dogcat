document.addEventListener('DOMContentLoaded', () => {
  // Estado
  let currentDate = new Date();
  let selectedDate = null;
  let selectedTime = null;

  // Elementos
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  const monthYearEl = document.getElementById('current-month-year');
  const calendarDatesEl = document.getElementById('calendar-dates');
  const confirmBtn = document.getElementById('confirm-booking');

  // Nomes dos meses
  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  // Renderiza o calendário
  function renderCalendar(date) {
    const year = date.getFullYear();
    const month = date.getMonth();

    monthYearEl.textContent = `${monthNames[month]} ${year}`;

    calendarDatesEl.innerHTML = '';

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    const prevLast = new Date(year, month, 0).getDate();
    for (let i = firstDay - 1; i >= 0; i--) {
      const dayEl = document.createElement('div');
      dayEl.classList.add('day', 'disabled');
      dayEl.textContent = prevLast - i;
      calendarDatesEl.appendChild(dayEl);
    }

    const today = new Date();
    const todayDate = today.getDate();
    const todayMonth = today.getMonth();
    const todayYear = today.getFullYear();

    for (let i = 1; i <= lastDate; i++) {
      const dayEl = document.createElement('div');
      dayEl.classList.add('day');
      dayEl.textContent = i;

      if (
        year < todayYear ||
        (year === todayYear && month < todayMonth) ||
        (year === todayYear && month === todayMonth && i < todayDate)
      ) {
        dayEl.classList.add('disabled');
      } else {
        dayEl.addEventListener('click', () => {
          document.querySelectorAll('.day.selected').forEach(el => el.classList.remove('selected'));
          dayEl.classList.add('selected');
          selectedDate = {
            day: i,
            month: month + 1,
            year: year
          };
        });
      }

      calendarDatesEl.appendChild(dayEl);
    }

    const totalCells = 42;
    const usedCells = firstDay + lastDate;
    const nextDays = totalCells - usedCells;
    for (let i = 1; i <= nextDays; i++) {
      const dayEl = document.createElement('div');
      dayEl.classList.add('day', 'disabled');
      dayEl.textContent = i;
      calendarDatesEl.appendChild(dayEl);
    }
  }

  prevBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar(currentDate);
  });

  nextBtn.addEventListener('click', () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar(currentDate);
  });

  renderCalendar(currentDate);

  // Seleção de horário
  const timeSlots = document.querySelectorAll('.time-slots-right .slot');
  timeSlots.forEach(slot => {
    slot.addEventListener('click', () => {
      timeSlots.forEach(s => s.classList.remove('active'));
      slot.classList.add('active');
      selectedTime = slot.textContent.split(' ')[0];
    });
  });

  // Confirmação de agendamento — COM SEU NÚMERO
  if (confirmBtn) {
    confirmBtn.addEventListener('click', (e) => {
      e.preventDefault();

      if (!selectedDate || !selectedTime) {
        alert('⚠️ Por favor, selecione uma data e um horário.');
        return;
      }

      const { day, month, year } = selectedDate;
      const formattedDate = `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}/${year}`;
      const message = `Olá! Gostaria de agendar um banho e tosa para meu pet no dia ${formattedDate} às ${selectedTime}.`;
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/5585998421339?text=${encodedMessage}`;

      alert(`✅ Você será redirecionado ao WhatsApp para confirmar:\n\n📅 ${formattedDate}\n⏰ ${selectedTime}\n\n⚠️ Seu horário só será reservado após nossa confirmação.`);
      window.open(whatsappUrl, '_blank');
    });
  }

  // Scroll suave
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });
});