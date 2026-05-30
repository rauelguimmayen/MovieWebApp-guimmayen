<template>
    <div id="adminboard">
    <h1 id="dashboard" class="text-center text-primary mt-5">Admin Dashboard</h1>
    
    <div v-if="showEditModal" class="modal d-block" tabindex="-1" style="background: rgba(0,0,0,0.5)">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Edit Movie</h5>
            <button class="btn-close" @click="closeModal"></button>
          </div>
          <div class="modal-body">
            <div class="mb-3">
              <label class="form-label">Title</label>
              <input v-model="editForm.title" type="text" class="form-control" />
            </div>
            <div class="mb-3">
              <label class="form-label">Director</label>
              <input v-model="editForm.director" type="text" class="form-control" />
            </div>
            <div class="mb-3">
              <label class="form-label">Year</label>
              <input v-model="editForm.year" type="number" class="form-control" />
            </div>
            <div class="mb-3">
              <label class="form-label">Description</label>
              <textarea v-model="editForm.description" class="form-control" rows="3"></textarea>
            </div>
            <div class="mb-3">
              <label class="form-label">Genre</label>
              <input v-model="editForm.genre" type="text" class="form-control" />
            </div>
            
            <div class="mb-3">
              <label class="form-label">Movie Image URL <span class="text-muted small">(optional)</span></label>
              <input v-model="editForm.imageUrl" type="url" class="form-control" placeholder="https://example.com/image.jpg" />
              
              <div v-if="editForm.imageUrl" class="mt-2">
                <img :src="editForm.imageUrl" alt="Preview" class="img-thumbnail"
                     style="max-height: 150px; object-fit: cover; width: 100%"
                     @error="imageError = true" @load="imageError = false" />
                <p v-if="imageError" class="text-danger small mt-1">Invalid image URL</p>
              </div>
            </div>

          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" @click="closeModal">Cancel</button>
            <button class="btn btn-primary" @click="saveEdit">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
    <div v-if="showDeleteModal" class="modal d-block" tabindex="-1" style="background: rgba(0,0,0,0.5)">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Delete Movie</h5>
            <button class="btn-close" @click="showDeleteModal = false"></button>
          </div>
          <div class="modal-body">
            <p>Are you sure you want to delete <strong>{{ movieToDelete?.title }}</strong>?</p>
            <p class="text-danger small">This action cannot be undone.</p>
          </div>
          <div class="modal-footer">
            <button class="btn btn-secondary" @click="showDeleteModal = false">Cancel</button>
            <button class="btn btn-danger" @click="deleteMovie">Delete</button>
          </div>
        </div>
      </div>
    </div>

    <table class="table table-striped border admin-movie-table">
      <colgroup>
        <col class="col-id" />
        <col class="col-title" />
        <col class="col-director" />
        <col class="col-year" />
        <col class="col-description" />
        <col class="col-genre" />
        <col class="col-action" />
        <col class="col-action" />
      </colgroup>

      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Director</th>
          <th>Year</th>
          <th>Description</th>
          <th>Genre</th>
          <th class="text-center" colspan="2">Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr id="adminmovietable" v-for="movie in moviesData" :key="movie._id">
          <td>{{ movie._id }}</td>
          <td>{{ movie.title }}</td>
          <td>{{ movie.director }}</td>
          <td>{{ movie.year }}</td>
          <td>{{ movie.description }}</td>
          <td>{{ movie.genre }}</td>
          <td>
            <button class="btn btn-primary btn-sm" @click="openEditModal(movie)">Edit</button>
          </td>
          <td>
            <button class="btn btn-danger btn-sm" @click="confirmDelete(movie)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
    </div>
</template>

<script setup>
    import { ref } from "vue";

    const props = defineProps({
        moviesData: Array,
    });

    const emit = defineEmits(["update-movie", "toggle-availability", "delete-movie"])

    const showDeleteModal = ref(false)
    const movieToDelete = ref(null)

    function confirmDelete(movie) {
      movieToDelete.value = movie
      showDeleteModal.value = true
    }

    function deleteMovie() {
      emit('delete-movie', { id: movieToDelete.value._id })
      showDeleteModal.value = false
      movieToDelete.value = null
    }

    const showEditModal = ref(false);
    const editForm = ref({});
    const selectedMovieId = ref(null);
    const imageError = ref(false)

    function openEditModal(movie) {
      editForm.value = { ...movie };
      selectedMovieId.value = movie._id;
      showEditModal.value = true;
      imageError.value = false 
    }

    function closeModal() {
      showEditModal.value = false;
      editForm.value = {};
      selectedMovieId.value = null;
      imageError.value = false 
    }

    function saveEdit() {
      emit("update-movie", { id: selectedMovieId.value, updatedData: editForm.value });
      closeModal();
    }


</script>
<style scoped>
.admin-movie-table {
  width: 100%;
  table-layout: fixed;
}

.admin-movie-table th,
.admin-movie-table td {
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
  vertical-align: middle;
}

.col-id {
  width: 20%;
}

.col-title {
  width: 13%;
}

.col-director {
  width: 12%;
}

.col-year {
  width: 6%;
}

.col-description {
  width: 25%;
}

.col-genre {
  width: 15%;
}

.col-action {
  width: 10%;
}

.admin-movie-table .btn {
  width: 100%;
  padding-left: 0.4rem;
  padding-right: 0.4rem;
}
</style>