function useInteractiveCard() {
  const handleMouseEnter = (event) => {
    const card = event.currentTarget;
    card.classList.add('hovered');
  };

  const handleMouseLeave = (event) => {
    const card = event.currentTarget;
    card.classList.remove('hovered');
  };

  return { handleMouseEnter, handleMouseLeave };
}

export { useInteractiveCard };