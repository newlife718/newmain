declare namespace google.maps {
  function importLibrary(libraryName: string): Promise<any>;
}

interface Window {
  initMap: () => void;
}