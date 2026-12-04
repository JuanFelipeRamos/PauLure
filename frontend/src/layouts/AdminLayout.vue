<script setup>
import AdminSidebar from '@/components/admin/AdminSidebar.vue';
import AdminTopbar from '@/components/admin/AdminTopbar.vue';

</script>


<template>
    <div class="admin">
        <AdminSidebar />
        
        <div class="admin__contenido">
            <AdminTopbar />
            <main class="admin__main">
                <RouterView />
            </main>
        </div>
    </div>
</template>


<style scoped>

.admin {
    display: grid;
    grid-template-columns: 280px 1fr;
    min-height: 100vh;
    
}

.admin__contenido {
    display: flex;
    flex-direction: column;
    min-width: 0;
}

.admin__main {
    flex: 1;
    padding: 24px 32px;
}

</style>