/* JavaScript Document
TemplateMo 603 Nexaverse
*/

// Loading Screen
window.addEventListener('load', () => {
   setTimeout(() => {
      document.getElementById('loadingScreen')?.classList.add('hidden');
   }, 1000);
});

// Elements
const menuItems = document.querySelectorAll('.menu-item');
const contentSections = document.querySelectorAll('.content-section');
const menuGrid = document.getElementById('menuGrid');
const mainHeader = document.getElementById('mainHeader');
const mainFooter = document.getElementById('mainFooter');

let isTransitioning = false;

// Menu Click
menuItems.forEach(item => {
   item.addEventListener('click', () => {
      if (isTransitioning) return;
      console.log('menu item clicked ->', item.dataset.section);
      showSection(item.dataset.section);
   });
});

// Show Section
function showSection(sectionId) {
   if (isTransitioning) return;
   console.log('showSection called for:', sectionId);
   isTransitioning = true;

   menuItems.forEach((item, index) => {
      item.style.transition = 'all 0.4s ease';
      item.style.opacity = '0';
      item.style.transform = 'translateY(40px) scale(0.9)';
   });

   mainHeader.style.transition = 'opacity 0.4s ease';
   mainHeader.style.opacity = '0';

   if (mainFooter) {
      mainFooter.style.transition = 'opacity 0.4s ease';
      mainFooter.style.opacity = '0';
   }

   setTimeout(() => {
      menuGrid.style.display = 'none';
      mainHeader.style.display = 'none';
      if (mainFooter) mainFooter.style.display = 'none';

      contentSections.forEach(sec => {
         sec.classList.remove('active');
         sec.style.display = 'none';
      });

      const section = document.getElementById(sectionId);
      if (!section) {
         console.error('Section not found:', sectionId);
         isTransitioning = false;
         return;
      }
      console.log('found section element:', section);
      section.style.display = 'block';
      section.classList.remove('active');
      void section.offsetWidth; // force reflow
      section.classList.add('active');


      // 🔥 FIX: bring section to top
      window.scrollTo({
         top: 0,
         behavior: 'smooth'
      });


      if (sectionId === 'introduction') {
         setTimeout(animateStats, 400);
      }

      isTransitioning = false;
   }, 500);
   window.scrollTo(0, 0);

}

// Back To Menu
function backToMenu() {
   if (isTransitioning) return;
   isTransitioning = true;

   const activeSection = [...contentSections].find(
      s => s.classList.contains('active')
   );

   if (!activeSection) {
      isTransitioning = false;
      return;
   }

   activeSection.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
   activeSection.style.opacity = '0';
   activeSection.style.transform = 'translateY(-20px)';

   setTimeout(() => {
      activeSection.classList.remove('active');
      activeSection.style.display = 'none';
      activeSection.style.opacity = '';
      activeSection.style.transform = '';
      activeSection.style.transition = '';

      menuGrid.style.display = 'grid';
      mainHeader.style.display = 'block';
      if (mainFooter) mainFooter.style.display = 'block';

      mainHeader.style.opacity = '0';
      mainHeader.style.transform = 'translateY(20px)';
      if (mainFooter) mainFooter.style.opacity = '0';

      menuItems.forEach(item => {
         item.style.opacity = '0';
         item.style.transform = 'translateY(30px) scale(0.9)';
      });

      setTimeout(() => {
         mainHeader.style.transition = 'all 0.5s ease';
         mainHeader.style.opacity = '1';
         mainHeader.style.transform = 'translateY(0)';

         if (mainFooter) {
            mainFooter.style.transition = 'all 0.5s ease';
            mainFooter.style.opacity = '1';
         }

         menuItems.forEach((item, index) => {
            setTimeout(() => {
               item.style.transition =
                  'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
               item.style.opacity = '1';
               item.style.transform = 'translateY(0) scale(1)';
            }, index * 80);
         });

         setTimeout(() => {
            isTransitioning = false;
         }, 600);
      }, 150);
   }, 500);
}

// Animate Stats
function animateStats() {
   document.querySelectorAll('.metric-value[data-target]').forEach((el, i) => {
      const target = parseInt(el.dataset.target);
      let current = 0;
      const step = target / 40;

      const timer = setInterval(() => {
         current += step;
         if (current >= target) {
            current = target;
            clearInterval(timer);
         }
         el.textContent = Math.floor(current);
      }, 30);
   });
}

// Tabs
function switchTab(btn, tabId) {
   document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
   btn.classList.add('active');

   document.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
   document.getElementById(tabId).classList.add('active');
}

// Gallery Filter
function filterGallery(category, btn) {
   document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
   btn.classList.add('active');

   document.querySelectorAll('.skill-card').forEach(card => {
      card.style.display =
         category === 'all' || card.dataset.category === category
            ? 'block'
            : 'none';
   });
}
