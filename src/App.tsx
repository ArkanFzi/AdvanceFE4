import "./App.css";
import { AlertDialog, Button, Flex, Text } from "@radix-ui/themes";

function App() {
  return (
    <>
      <Flex gap="200px" direction="row">
        <Text>Hello from Radix Themes </Text>
        <Button>Let's go</Button>
      </Flex>

      <AlertDialog.Root>
        <AlertDialog.Trigger>
          <Button color="red">Ban user</Button>
        </AlertDialog.Trigger>
        <AlertDialog.Content maxWidth="450px">
          <AlertDialog.Title>Ban user</AlertDialog.Title>
          <AlertDialog.Description size="2">
            Are you sure? This application will no longer be accessible and any
            existing sessions will be expired to that user.
          </AlertDialog.Description>

          <Flex gap="3" mt="4" justify="end">
            <AlertDialog.Cancel>
              <Button variant="soft" color="gray">
                Cancel
              </Button>
            </AlertDialog.Cancel>
            <AlertDialog.Action>
              <Button variant="solid" color="red">
                Ban user
              </Button>
            </AlertDialog.Action>
          </Flex>
        </AlertDialog.Content>
      </AlertDialog.Root>
    </>
  );
}

export default App;
