# Cookiecutter Python Package

Cookiecutter Python Package is a `cookiecutter` template that makes generating
new Python packages at Pryon easier and more standardized!

Follow the [Setting up TypeScript][0] instructions to ensure you have `cookiecutter`
configured according to Pryon Python Standards.

## Usage

Assuming you've completed [Setting Up TypeScript][0], you should be able to target
the `pryoninc` alias to render this as the base template for your new package.

```shell
$ cookiecutter pryoninc:cookiecutter-typescript-express
You've downloaded /Users/cdimarebaits/.cookiecutters/cookiecutter-typescript-express before. Is it okay to delete and re-download it? [y/n] (y):
Enter passphrase for key '/Users/cdimarebaits/.ssh/id_rsa':
  [1/8] author (Christian DiMare-Baits):
  [2/8] username (cdimarebaits):
  [3/8] email (cdimarebaits@pryoninc.com):
  [4/8] name (Hello Package): Test Package
  [5/8] slug (test-package):
  [6/8] package (test_package): pryontest
  [7/8] version (0.1.0):
  [8/8] description (A package that says hello!): A package to test that an engineer has setup Python and Bitbucket correctly.
```

The new package is generated in your current working directory.

```shell
$ ls ./test-package
total 36K
   0 drwxr-xr-x 4 cdimarebaits staff  128 Aug 26 09:34 docs/
   0 drwxr-xr-x 3 cdimarebaits staff   96 Aug 26 09:34 src/
   0 drwxr-xr-x 3 cdimarebaits staff   96 Aug 26 09:34 tests/
4.0K -rw-r--r-- 1 cdimarebaits staff 3.1K Aug 26 09:34 .gitignore
4.0K -rw-r--r-- 1 cdimarebaits staff  153 Aug 26 09:34 MANIFEST.in
4.0K -rw-r--r-- 1 cdimarebaits staff 1.1K Aug 26 09:34 README.md
4.0K -rw-r--r-- 1 cdimarebaits staff  109 Aug 26 09:34 mkdocs.yml
4.0K -rw-r--r-- 1 cdimarebaits staff  672 Aug 26 09:34 pyproject.toml
4.0K -rw-r--r-- 1 cdimarebaits staff   42 Aug 26 09:34 requirements.test.txt
   0 -rw-r--r-- 1 cdimarebaits staff    0 Aug 26 09:34 requirements.txt
4.0K -rw-r--r-- 1 cdimarebaits staff 1.2K Aug 26 09:34 ruff.toml
   0 -rw-r--r-- 1 cdimarebaits staff    0 Aug 26 09:34 setup.cfg
4.0K -rw-r--r-- 1 cdimarebaits staff   38 Aug 26 09:34 setup.py
4.0K -rw-r--r-- 1 cdimarebaits staff 3.3K Aug 26 09:34 tasks.py

$ cat ./test/README.md
# Test Package

A package to test that an engineer has setup TypeScript and Bitbucket correctly.
...
```

Due to the `hooks/post_gen_project.sh` hook, you should have a new git repository
on your local machine that you can publish to Bitbucket when you're ready.

```shell
$ cd ./test-package && git log
commit 665f447c5a5188dcf972ed9cf19abe980f5bcdd2 (HEAD -> main)
Author: Christian DiMare-Baits <cdimarebaits@pryoninc.com>
Date:   Mon Aug 26 09:51:32 2024 -0500

    Generated from pryoninc:cookiecutter-typescript-express
```

[0]: https://pryoninc.atlassian.net/wiki/x/MgBbjw