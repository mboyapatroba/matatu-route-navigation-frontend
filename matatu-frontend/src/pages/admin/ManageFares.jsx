import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import { fareService } from "../../services/fareService";
import FaresTable from "../../components/admin/FaresTable";
import FareForm from "../../components/admin/FareForm";
import Modal from "../../components/common/Modal";
import CommonButton from "../../components/common/CommonButton";
import { showSuccess, showError, confirmDelete } from "../../utils/swal";

function ManageFares() {
  const { fares, routes, fetchFares, fetchRoutes, loadingFares } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingFare, setEditingFare] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchFares({ limit: 200 });
    fetchRoutes({ limit: 200 });
  }, []);

  const openCreate = () => {
    setEditingFare(null);
    setModalOpen(true);
  };
  const openEdit = (fare) => {
    setEditingFare(fare);
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setEditingFare(null);
  };

  const handleSubmit = async (data) => {
    setSubmitting(true);
    try {
      if (editingFare) {
        await fareService.update(editingFare._id, data);
        showSuccess("Fare Updated", "Fare has been updated successfully.");
      } else {
        await fareService.create(data);
        showSuccess("Fare Created", "Fare has been created successfully.");
      }
      closeModal();
      fetchFares({ limit: 200 });
    } catch (err) {
      showError(
        "Error",
        err.response?.data?.message || "Something went wrong.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const result = await confirmDelete("this fare");
    if (!result.isConfirmed) return;
    try {
      await fareService.delete(id);
      showSuccess("Deleted", "Fare removed successfully.");
      fetchFares({ limit: 200 });
    } catch (err) {
      showError(
        "Delete Failed",
        err.response?.data?.message || "Could not delete fare.",
      );
    }
  };

  // Routes that don't already have a fare (for create dropdown)
  const fareRouteIds = new Set(fares.map((f) => f.route?._id || f.route));
  const availableRoutes = routes.filter((r) => !fareRouteIds.has(r._id));

  return (
    <div className="p-6 max-w-7xl mx-auto animate-fade-in">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Manage Fares</h1>
          <p className="text-sm text-white/40 mt-1">
            {fares.length} fare{fares.length !== 1 ? "s" : ""} configured
          </p>
        </div>
        <CommonButton
          text="+ New Fare"
          onClick={openCreate}
          disabled={availableRoutes.length === 0 && !editingFare}
          title={
            availableRoutes.length === 0 ? "All routes already have fares" : ""
          }
        />
      </div>

      {/* Info banner when all routes have fares */}
      {availableRoutes.length === 0 && routes.length > 0 && (
        <div className="mb-4 px-4 py-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-sm text-amber-400 flex items-center gap-2">
          <span></span>
          All routes already have fares assigned. Delete a fare to reassign.
        </div>
      )}

      <FaresTable
        fares={fares}
        onEdit={openEdit}
        onDelete={handleDelete}
        loading={loadingFares}
      />

      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={editingFare ? "Edit Fare" : "Create New Fare"}
      >
        <FareForm
          onSubmit={handleSubmit}
          loading={submitting}
          initialData={editingFare}
          routes={editingFare ? routes : availableRoutes}
        />
      </Modal>
    </div>
  );
}

export default ManageFares;
