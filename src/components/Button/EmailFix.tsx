import { useState } from "react";
import { Modal, Button, Textarea, TextInput, Group, Notification, ActionIcon, Tooltip } from "@mantine/core";
import { IconBug, IconCheck, IconX } from "@tabler/icons-react";
import SupportService from "../../api/services/Support.service";

export function EmailFix() {
  const [opened, setOpened] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const  HandleSendBugReport = async () => {
    setLoading(true);
    setError("");

    try {
      await SupportService.sendBugReport({ subject, message });
      setSuccess(true);
      setSubject("");
      setMessage("");
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Erreur lors de l'envoi du rapport de bug");
      
    }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      
      <Tooltip
        label="Un problème ? Dites-le au développeur !"
        position="top"
        withArrow
        transitionProps={{ duration: 200, timingFunction: 'ease' }}
      >
        <ActionIcon
          size="xl"
          radius="xl"
          color="orange"
          style={{ position: "fixed", bottom: 20, right: 20, zIndex: 9999 }}
          onClick={() => setOpened(true)}
        >
          <IconBug size={28} />
        </ActionIcon>
      </Tooltip>

      <Modal opened={opened} onClose={() => setOpened(false)} title="Signaler un problème" centered>
        {success && (
          <Notification
            icon={<IconCheck size={18} />}
            color="teal"
            onClose={() => setSuccess(false)}
            mb="sm"
          >
            Email envoyé avec succès !
          </Notification>
        )}
        {error && (
          <Notification
            icon={<IconX size={18} />}
            color="red"
            onClose={() => setError("")}
            mb="sm"
          >
            {error}
          </Notification>
        )}
        <TextInput
          label="Objet"
          placeholder="Sujet de l'email"
          value={subject}
          onChange={(e) => setSubject(e.currentTarget.value)}
          required
          mt="sm"
        />
        <Textarea
          label="Message"
          placeholder="Écrivez votre message ici..."
          value={message}
          onChange={(e) => setMessage(e.currentTarget.value)}
          required
          mt="sm"
        />
        <Group align="right" mt="md">
          <Button variant="gradient" gradient={{ from: "pink", to: "orange" }} onClick={HandleSendBugReport} mt="md" loading={loading}>
            Envoyer
          </Button>
        </Group>
      </Modal>
    </>
  );
}
