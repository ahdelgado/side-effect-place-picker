import { useRef, useState, useEffect, useCallback } from 'react';
import Places from './components/Places.jsx';
import { AVAILABLE_PLACES } from './data.js';
import Modal from './components/Modal.jsx';
import DeleteConfirmation from './components/DeleteConfirmation.jsx';
import logoImg from './assets/logo.png';
import { sortPlacesByDistance } from './loc.js';

// localStorage helpers
const getStoredPlaceIds = () => JSON.parse(localStorage.getItem('selectedPlaces')) || [];
const setStoredPlaceIds = (ids) => localStorage.setItem('selectedPlaces', JSON.stringify(ids));

const getInitialPlaces = () => {
  const ids = getStoredPlaceIds();
  return ids.map((id) => AVAILABLE_PLACES.find((place) => place.id === id));
};

function App() {
  const selectedPlace = useRef();
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [availablePlaces, setAvailablePlaces] = useState([]);
  const [pickedPlaces, setPickedPlaces] = useState(getInitialPlaces());

  useEffect(() => {
    navigator.geolocation.getCurrentPosition((position) => {
      const sortedPlaces = sortPlacesByDistance(
        AVAILABLE_PLACES,
        position.coords.latitude,
        position.coords.longitude
      );
      setAvailablePlaces(sortedPlaces);
    });
  }, []);

  const handleStartRemovePlace = (id) => {
    selectedPlace.current = id;
    setModalIsOpen(true);
  };

  const handleSelectPlace = (id) => {
    setPickedPlaces((prev) => {
      if (prev.some((place) => place.id === id)) return prev;
      const place = AVAILABLE_PLACES.find((p) => p.id === id);
      return [place, ...prev];
    });

    const storedIds = getStoredPlaceIds();
    if (!storedIds.includes(id)) {
      setStoredPlaceIds([id, ...storedIds]);
    }
  };

  const handleRemovePlace = useCallback(() => {
    setPickedPlaces((prev) => prev.filter((p) => p.id !== selectedPlace.current));
    
    const storedIds = getStoredPlaceIds();
    setStoredPlaceIds(storedIds.filter((id) => id !== selectedPlace.current));
    
    setModalIsOpen(false);
  }, []);

  return (
    <>
      <Modal open={modalIsOpen} onClose={() => setModalIsOpen(false)}>
        <DeleteConfirmation
          onCancel={() => setModalIsOpen(false)}
          onConfirm={handleRemovePlace}
        />
      </Modal>

      <header>
        <img src={logoImg} alt="Stylized globe" />
        <h1>PlacePicker</h1>
        <p>
          Create your personal collection of places you would like to visit or
          you have visited.
        </p>
      </header>
      <main>
        <Places
          title="I'd like to visit ..."
          fallbackText="Select the places you would like to visit below."
          places={pickedPlaces}
          onSelectPlace={handleStartRemovePlace}
        />
        <Places
          title="Available Places"
          places={availablePlaces}
          fallbackText="Sorting places by distance..."
          onSelectPlace={handleSelectPlace}
        />
      </main>
    </>
  );
}

export default App;
