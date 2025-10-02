# Student Data Sorting Visualization

A web-based visualization tool for various sorting algorithms applied to student data (Name: Marks). The project demonstrates how sorting algorithms work and compares their performance.

## Features

- **Multiple Sorting Algorithms**: Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, and Quick Sort
- **Interactive Visualization**: Real-time visualization of the sorting process
- **Performance Metrics**: Time complexity, comparisons, swaps, and total operations
- **Custom Data Input**: Enter your own student data or generate random data
- **Responsive Design**: Works on desktop and mobile devices
- **Educational Content**: Detailed information about each algorithm

## Project Structure

- `index.html` - Main HTML file
- `css/style.css` - Styling and responsive design
- `js/app.js` - Main application logic
- `js/wasm-simulator.js` - Simulates WebAssembly behavior
- `c/` - C source files for sorting algorithms

## How to Use

1. **Enter Student Data**: Use the format "Name:Marks" separated by commas
2. **Select Algorithm**: Choose from available sorting algorithms
3. **Choose Order**: Ascending (low to high) or Descending (high to low)
4. **Set Speed**: Adjust animation speed for visualization
5. **Click Sort**: Watch the algorithm in action and see performance metrics

## Algorithms Implemented

1. **Bubble Sort**: O(n²) time complexity, O(1) space complexity
2. **Selection Sort**: O(n²) time complexity, O(1) space complexity  
3. **Insertion Sort**: O(n²) time complexity, O(1) space complexity
4. **Merge Sort**: O(n log n) time complexity, O(n) space complexity
5. **Quick Sort**: O(n log n) average time complexity, O(log n) space complexity

## Technical Details

- Uses array of structures to represent student data
- Each algorithm implemented in separate C files
- WebAssembly compilation simulation for browser execution
- Modular JavaScript architecture
- CSS Grid and Flexbox for responsive layout

## Future Enhancements

- Actual WebAssembly compilation of C code
- Step-by-step visualization with animations
- Sound effects for sorting operations
- Export sorted data to CSV
- More sorting algorithms (Heap Sort, Radix Sort, etc.)
- Comparative analysis of algorithms

## License

MIT License - Feel free to use this project for educational purposes.