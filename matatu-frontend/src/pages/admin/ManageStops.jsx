import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import { stopService } from "../../services/stopService";
import StopsTable from "../../components/admin/StopsTable";
import StopForm from "../../components/admin/StopForm";
import Modal from "../../components/common/Modal";
import CommonButton from "../../components/common/CommonButton";
import { showSuccess, showError, confirmDelete } from "../../utils/swal";

function ManageStops() {
  const { stops, fetchStops, loadingStops } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingStop, setEditingStop] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchStops({ limit: 200 });
  }, []);

  const openCreate = () => {
    setEditingStop(null);
    setModalOpen(true);
  };
  const openEdit = (stop) => {
    setEditingStop(stop);
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setEditingStop(null);
  };

  const handleSubmit = async (data) => {
    setSubmitting(true);
    try {
      if (editingStop) {
        await stopService.update(editingStop._id, data);
        showSuccess("Stop Updated", `${data.name} has been updated.`);
      } else {
        await stopService.create(data);
        showSuccess("Stop Created", `${data.name} has been added.`);
      }
      closeModal();
      fetchStops({ limit: 200 });
    } catch (err) {
      showError(
        "Error",
        err.response?.data?.message || "Something went wrong.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, name) => {
    const result = await confirmDelete(`stop "${name}"`);
    if (!result.isConfirmed) return;
    try {
      await stopService.delete(id);
      showSuccess("Deleted", `${name} has been removed.`);
      fetchStops({ limit: 200 });
    } catch (err) {
      showError(
        "Delete Failed",
        err.response?.data?.message || "Could not delete stop.",
      );
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Manage Stops</h1>
          <p className="text-sm text-white/40 mt-1">
            {stops.length} stop{stops.length !== 1 ? "s" : ""} registered
          </p>
        </div>
        <CommonButton text="+ New Stop" onClick={openCreate} />
      </div>

      {/* Table */}
      <StopsTable
        stops={stops}
        onEdit={openEdit}
        onDelete={handleDelete}
        loading={loadingStops}
      />

      {/* Create / Edit Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={
          editingStop ? `Edit Stop — ${editingStop.name}` : "Create New Stop"
        }
      >
        <StopForm
          onSubmit={handleSubmit}
          loading={submitting}
          initialData={editingStop}
        />
      </Modal>
    </div>
  );
}

export default ManageStops;
