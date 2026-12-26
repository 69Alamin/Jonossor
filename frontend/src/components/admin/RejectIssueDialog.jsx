import { useT } from "../../hooks/useTranslation";
import { useState } from "react";
import { Modal, Button } from "react-bootstrap";
import { ErrorNotice } from "../common/ErrorNotice";
import { Field } from "../forms/Field";
import { BusyButton } from "../forms/BusyButton";

export function RejectIssueDialog({ issue, busy, error, onClose, onReject }) {
  const { t } = useT(),
    [reason, setReason] = useState("");
  function submit(e) {
    e.preventDefault();
    if (reason.trim().length >= 10) onReject(reason.trim());
  }
  return (
    <Modal
      show={!!issue}
      onHide={busy ? () => {} : onClose}
      onExited={() => setReason("")}
      centered
    >
      <form onSubmit={submit}>
        <Modal.Header closeButton={!busy}>
          <Modal.Title>{t("admin.rejectTitle")}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>{issue?.title}</p>
          <ErrorNotice error={error} />
          <Field label={t("admin.reason")} help={t("admin.rejectHelp")}>
            <textarea
              className="form-control"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              minLength={10}
              maxLength={1000}
              required
              rows={4}
            />
          </Field>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" disabled={busy} onClick={onClose}>
            {t("ui.cancel")}
          </Button>
          <BusyButton busy={busy || reason.trim().length < 10} variant="danger">
            {t("admin.confirmReject")}
          </BusyButton>
        </Modal.Footer>
      </form>
    </Modal>
  );
}
