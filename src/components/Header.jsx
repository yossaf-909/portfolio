import React from 'react'

const Header = () => {
  const smoothScroll = (targetId) => {
    const target = document.getElementById(targetId);
    if (!target) return;

    const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    const duration = 1000; 
    let start = null;

    const easeInOutCubic = (t) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animation = (currentTime) => {
      if (start === null) start = currentTime;
      const timeElapsed = currentTime - start;
      const progress = Math.min(timeElapsed / duration, 1);
      window.scrollTo(0, startPosition + distance * easeInOutCubic(progress));
      if (timeElapsed < duration) requestAnimationFrame(animation);
    };

    requestAnimationFrame(animation);
  };

  const handleClick = (e, sectionId) => {
    e.preventDefault();
    smoothScroll(sectionId);
  };

  return (
    <header className='header'>
        <nav className='nav-container'>
            <h1 className='h1-H phon-size'> Youssaf</h1>
            <ul className='nav-links'>
                <li><a className='phon-size' href="#skills" onClick={(e) => handleClick(e, 'skills')}>About</a></li>
                <li><a className='phon-size' href="#experience" onClick={(e) => handleClick(e, 'experience')}>Experience</a></li>
                <li><a className='phon-size' href="#contact" onClick={(e) => handleClick(e, 'contact')}>Contact with me</a></li>
            </ul>
        </nav>
    </header>
  )
}

export default Header
