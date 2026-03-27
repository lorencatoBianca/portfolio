import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, BookOpen } from 'lucide-react';
import { booksData } from '../../datas/booksData.js';
import styles from './Books.module.css';

const Books = () => {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(Math.ceil(scrollLeft + clientWidth) < scrollWidth);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const handleScrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const handleScrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  return (
    <section id="books" className={styles['books-section']}>
      <h2 className={styles['section-title']}>Technical Library</h2>
      <p className={styles['books-desc']}>
        I have a passion for reading, and technical software and management books are no exception. Here is my reading list:
      </p>

      <div className={styles['carousel-container']}>
        {canScrollLeft && (
          <button className={`${styles['carousel-btn']} ${styles.left}`} onClick={handleScrollLeft} aria-label="Scroll left">
            <ChevronLeft size={30} />
          </button>
        )}

        <div 
          className={styles['carousel-track']} 
          ref={scrollRef}
          onScroll={checkScroll}
        >
          {booksData.map((book) => (
            <div key={book.id} className={`${styles['book-card']} ${styles['glass-panel']}`}>
              <div className={styles['book-image-wrapper']}>
                <img src={book.image} alt={book.title} className={styles['book-image']} />
                <div className={styles['book-overlay']}>
                  <BookOpen size={32} color="var(--primary-glow)" />
                </div>
              </div>
              <div className={styles['book-info']}>
                <h4 className={styles['book-title']}>{book.title}</h4>
                <p className={styles['book-author']}>{book.author}</p>
                <p className={styles['book-synopsis']}>{book.description}</p>
              </div>
            </div>
          ))}
        </div>

        {canScrollRight && (
          <button className={`${styles['carousel-btn']} ${styles.right}`} onClick={handleScrollRight} aria-label="Scroll right">
            <ChevronRight size={30} />
          </button>
        )}
      </div>
    </section>
  );
};

export default Books;