import { useState } from "react";
import CabinSections from "../features/cabins/CabinSections";
import CabinsForm from "../features/cabins/CabinsForm";
import Button from "../ui/Button";
import Modal from "../ui/Modal";

export default function Cabins() {
  const [modal, setModal] = useState(false);
  return (
    <div className="flex flex-col gap-8">
      <CabinSections />
      <Button className="w-full" onClick={() => setModal((modal) => !modal)}>
        Add Cabin
      </Button>
      {modal && (
        <Modal onClose={setModal}>
          <CabinsForm onClose={setModal} />
        </Modal>
      )}
    </div>
  );
}
