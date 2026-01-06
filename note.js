// Select DOM Elements
const noteInput = document.getElementById('noteInput');
const addNoteBtn = document.getElementById('addNoteBtn');
const notesContainer = document.getElementById('notesContainer');
const errorMessage = document.getElementById('errorMessage');

// Modal Elements
const editModal = document.getElementById('editModal');
const editInput = document.getElementById('editInput');
const saveEditBtn = document.getElementById('saveEditBtn');

let notes = JSON.parse(localStorage.getItem('notes')) || [];
let currentEditId = null;

// Initial Render
renderNotes();

// Create Note Function
addNoteBtn.addEventListener('click', () => {
    const content = noteInput.value.trim();

    if (!content) {
        errorMessage.classList.remove('hidden');
        return;
    }

    errorMessage.classList.add('hidden');
    const newNote = {
        id: Date.now(),
        content: content,
        date: new Date().toLocaleDateString()
    };

    notes.push(newNote);
    saveAndRender();
    noteInput.value = '';
});

// Delete Note
function deleteNote(id) {
    notes = notes.filter(note => note.id !== id);
    saveAndRender();
}

// Edit Note (Open Modal)
function openEditModal(id) {
    currentEditId = id;
    const noteToEdit = notes.find(n => n.id === id);
    editInput.value = noteToEdit.content;
    editModal.classList.remove('hidden');
}

function closeModal() {
    editModal.classList.add('hidden');
}

// Save Edited Note
saveEditBtn.addEventListener('click', () => {
    const updatedContent = editInput.value.trim();
    if (updatedContent) {
        notes = notes.map(note => 
            note.id === currentEditId ? { ...note, content: updatedContent } : note
        );
        saveAndRender();
        closeModal();
    }
});

// Helper: Save to LocalStorage and update UI
function saveAndRender() {
    localStorage.setItem('notes', JSON.stringify(notes));
    renderNotes();
}

// Render Notes to UI
function renderNotes() {
    notesContainer.innerHTML = '';
    
    notes.forEach(note => {
        const noteCard = document.createElement('div');
        noteCard.className = 'bg-white p-5 rounded-lg shadow-sm border border-gray-200 flex flex-col justify-between';
        
        noteCard.innerHTML = `
            <p class="text-gray-700 whitespace-pre-wrap">${note.content}</p>
            <div class="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                <span class="text-xs text-gray-400">${note.date}</span>
                <div class="flex gap-2">
                    <button onclick="openEditModal(${note.id})" class="text-blue-500 hover:text-blue-700 text-sm font-medium">Edit</button>
                    <button onclick="deleteNote(${note.id})" class="text-red-500 hover:text-red-700 text-sm font-medium">Delete</button>
                </div>
            </div>
        `;
        notesContainer.appendChild(noteCard);
    });
}