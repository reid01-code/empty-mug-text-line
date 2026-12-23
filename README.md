# empty-mug-text-line

A single validated line, 160 characters or fewer: the text your empty mug sends you at 3 PM, begging for a refill. The program checks the line's length, shape, topic words, and beat order, writes it to `entry.txt`, reads it back, and prints it.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This prints the line to stdout and writes the same line to `./out/entry.txt`.
