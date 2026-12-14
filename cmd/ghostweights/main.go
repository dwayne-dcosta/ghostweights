package main

import (
	"os"
	"os/exec"
)

func main() {
	cmd := exec.Command("go", append([]string{"run", "github.com/dwayne-dcosta/ghostweights/cli@latest"}, os.Args[1:]...)...)
	cmd.Stdin, cmd.Stdout, cmd.Stderr = os.Stdin, os.Stdout, os.Stderr
	if err := cmd.Run(); err != nil {
		if e, ok := err.(*exec.ExitError); ok {
			os.Exit(e.ExitCode())
		}
		os.Exit(1)
	}
}
