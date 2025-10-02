// Main Application Logic

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const studentDataInput = document.getElementById('studentData');
    const algorithmSelect = document.getElementById('algorithm');
    const orderSelect = document.getElementById('order');
    const speedSelect = document.getElementById('speed');
    const sortBtn = document.getElementById('sortBtn');
    const randomBtn = document.getElementById('randomBtn');
    const resetBtn = document.getElementById('resetBtn');
    const studentList = document.getElementById('studentList');
    const sortInfo = document.getElementById('sortInfo');
    const performanceMetrics = document.getElementById('performanceMetrics');
    
    // State
    let students = [];
    let originalStudents = [];
    let isSorting = false;
    
    // Initialize
    parseStudentData();
    renderStudentList();
    highlightAlgorithmInfo();
    
    // Event Listeners
    studentDataInput.addEventListener('change', parseStudentData);
    algorithmSelect.addEventListener('change', highlightAlgorithmInfo);
    sortBtn.addEventListener('click', startSorting);
    randomBtn.addEventListener('click', generateRandomData);
    resetBtn.addEventListener('click', resetData);
    
    // Parse student data from input
    function parseStudentData() {
        const data = studentDataInput.value.split(',');
        students = [];
        originalStudents = [];
        
        for (let item of data) {
            const [name, marks] = item.split(':');
            if (name && marks && !isNaN(marks.trim())) {
                const student = {
                    name: name.trim(),
                    marks: parseInt(marks.trim())
                };
                students.push(student);
                originalStudents.push({...student});
            }
        }
        
        if (students.length === 0) {
            students = [
                { name: "John", marks: 85 },
                { name: "Alice", marks: 92 },
                { name: "Bob", marks: 78 }
            ];
            originalStudents = [...students];
        }
        
        renderStudentList();
        updateSortInfo('Data parsed successfully. Ready to sort.');
    }
    
    // Render student list
    function renderStudentList(highlightIndices = []) {
        studentList.innerHTML = '';
        
        students.forEach((student, index) => {
            const studentElement = document.createElement('div');
            studentElement.className = 'student-item';
            
            if (highlightIndices.includes(index)) {
                studentElement.classList.add('highlight');
            }
            
            // Add sorted class to all items when showing final sorted list
            if (highlightIndices.length === 0 && !isSorting) {
                studentElement.classList.add('sorted');
            }
            
            studentElement.innerHTML = `
                <span class="student-name">${student.name}</span>
                <span class="student-marks">${student.marks}</span>
            `;
            studentList.appendChild(studentElement);
        });
    }
    
    // Update sort information
    function updateSortInfo(message) {
        sortInfo.textContent = message;
    }
    
    // Highlight algorithm information
    function highlightAlgorithmInfo() {
        const algorithm = algorithmSelect.value;
        const infoCards = document.querySelectorAll('.info-card');
        
        infoCards.forEach(card => {
            card.classList.remove('active');
            if (card.dataset.algorithm === algorithm) {
                card.classList.add('active');
            }
        });
    }
    
    // Generate random student data
    function generateRandomData() {
        const names = [
            'John', 'Alice', 'Bob', 'Emma', 'Michael', 'Sophia', 
            'William', 'Olivia', 'James', 'Isabella', 'Liam', 'Mia', 
            'Noah', 'Charlotte', 'Benjamin', 'Amelia', 'Lucas', 'Harper'
        ];
        const data = [];
        
        // Generate 8-12 random students
        const count = Math.floor(Math.random() * 5) + 8;
        
        for (let i = 0; i < count; i++) {
            const name = names[Math.floor(Math.random() * names.length)];
            const marks = Math.floor(Math.random() * 41) + 60; // 60-100
            data.push(`${name}:${marks}`);
        }
        
        studentDataInput.value = data.join(',');
        parseStudentData();
        updateSortInfo('Random data generated successfully.');
    }
    
    // Reset to original data
    function resetData() {
        if (isSorting) return;
        
        students = [...originalStudents];
        renderStudentList();
        updateSortInfo('Data reset to original state.');
        performanceMetrics.innerHTML = '';
    }
    
    // Start sorting process
    async function startSorting() {
        if (isSorting) return;
        
        isSorting = true;
        sortBtn.disabled = true;
        
        const algorithm = algorithmSelect.value;
        const order = orderSelect.value;
        const speed = speedSelect.value;
        
        updateSortInfo(`Sorting using ${algorithmSelect.options[algorithmSelect.selectedIndex].text} in ${order === 'asc' ? 'ascending' : 'descending'} order...`);
        
        try {
            // Show sorting animation
            await showSortingAnimation(algorithm, order, speed);
            
            // Perform actual sorting
            const sortedStudents = performSorting(algorithm, order);
            students = sortedStudents;
            
            // Render the final sorted list
            renderStudentList();
            
            // Update metrics
            const metrics = wasmSimulator.getMetrics();
            displayPerformanceMetrics(metrics);
            
            updateSortInfo(`Sorting completed successfully using ${algorithmSelect.options[algorithmSelect.selectedIndex].text}!`);
        } catch (error) {
            updateSortInfo('Error during sorting: ' + error.message);
        } finally {
            isSorting = false;
            sortBtn.disabled = false;
        }
    }
    
    // Show sorting animation
    async function showSortingAnimation(algorithm, order, speed) {
        const delay = getSpeedDelay(speed);
        
        // Create a copy for animation
        const animationStudents = [...students];
        
        // Simple animation showing the sorting process
        for (let i = 0; i < animationStudents.length; i++) {
            // Highlight current element being processed
            renderStudentList([i]);
            await sleep(delay / 2);
        }
        
        // Final highlight of all elements
        renderStudentList(Array.from({length: animationStudents.length}, (_, i) => i));
        await sleep(delay);
    }
    
    // Sleep function for animations
    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    // Get delay based on speed selection
    function getSpeedDelay(speed) {
        switch(speed) {
            case 'slow': return 800;
            case 'medium': return 400;
            case 'fast': return 150;
            default: return 400;
        }
    }
    
    // Perform actual sorting
    function performSorting(algorithm, order) {
        let sortedStudents;
        
        switch(algorithm) {
            case 'bubble':
                sortedStudents = wasmSimulator.bubbleSort(students, order);
                break;
            case 'selection':
                sortedStudents = wasmSimulator.selectionSort(students, order);
                break;
            case 'insertion':
                sortedStudents = wasmSimulator.insertionSort(students, order);
                break;
            case 'merge':
                sortedStudents = wasmSimulator.mergeSort(students, order);
                break;
            case 'quick':
                sortedStudents = wasmSimulator.quickSort(students, order);
                break;
            default:
                sortedStudents = [...students];
        }
        
        return sortedStudents;
    }
    
    // Display performance metrics
    function displayPerformanceMetrics(metrics) {
        performanceMetrics.innerHTML = `
            <h3>Performance Metrics</h3>
            <div class="metrics-grid">
                <div class="metric">
                    <div>Time Taken</div>
                    <div class="metric-value">${metrics.time} ms</div>
                </div>
                <div class="metric">
                    <div>Comparisons</div>
                    <div class="metric-value">${metrics.comparisons}</div>
                </div>
                <div class="metric">
                    <div>Swaps</div>
                    <div class="metric-value">${metrics.swaps}</div>
                </div>
                <div class="metric">
                    <div>Total Operations</div>
                    <div class="metric-value">${metrics.operations}</div>
                </div>
            </div>
        `;
    }
    
    // Initial highlight of algorithm info
    function highlightAlgorithmInfo() {
        const algorithm = algorithmSelect.value;
        const infoCards = document.querySelectorAll('.info-card');
        
        infoCards.forEach(card => {
            card.classList.remove('active');
            if (card.dataset.algorithm === algorithm) {
                card.classList.add('active');
            }
        });
    }
});