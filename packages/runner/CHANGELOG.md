## [0.0.24](https://github.com/Doubleshotjs/doubleshot/compare/runner@0.0.23...runner@0.0.24) (2026-12-17)


### Bug Fixes

* **runner:** exit with 1 when a beforeRun hook stops the run ([f027132](https://github.com/Doubleshotjs/doubleshot/commit/f027132ab100827bf4f840c3e706b0c31563c434))


### BREAKING CHANGES

* **runner:** if the beforeRun hook of a killOthersWhenExit command fails or returns false, no command is executed and dsr now exits with 1 instead of 0.
## [0.0.23](https://github.com/Doubleshotjs/doubleshot/compare/runner@0.0.22...runner@0.0.23) (2026-12-17)


### Bug Fixes

* **deps:** update dependency tsdown to v0.23.0 ([#2045](https://github.com/Doubleshotjs/doubleshot/issues/2045)) ([d8001a2](https://github.com/Doubleshotjs/doubleshot/commit/d8001a2231c2bae9e99e03a9648bbad78f8dc56e))
* **deps:** update dependency tsdown to v0.23.1 ([#2097](https://github.com/Doubleshotjs/doubleshot/issues/2097)) ([3d9406f](https://github.com/Doubleshotjs/doubleshot/commit/3d9406fe1e4bbd677ed629b0f6d474e09c6a4c5e))
* **deps:** update dependency tsdown to v0.23.10 ([#2141](https://github.com/Doubleshotjs/doubleshot/issues/2141)) ([f24a7c3](https://github.com/Doubleshotjs/doubleshot/commit/f24a7c347b3179b76385fd59b7ccbdf2f89a795d))
* **deps:** update dependency tsdown to v0.23.9 ([#2115](https://github.com/Doubleshotjs/doubleshot/issues/2115)) ([b39fde4](https://github.com/Doubleshotjs/doubleshot/commit/b39fde42e6d34005a01dfc5215996691125a85b3))
* isolate Electron test fixtures for pnpm 12 and stabilize Vite tests ([a5cad87](https://github.com/Doubleshotjs/doubleshot/commit/a5cad8728201ef22661a48b31088ce03155c5794))
* migrate macOS CI, unblock tsdown and refresh dependencies ([#2116](https://github.com/Doubleshotjs/doubleshot/issues/2116)) ([8582911](https://github.com/Doubleshotjs/doubleshot/commit/858291106f1a10f1b64aa0aac9d0a579ef9a2a97))
* **runner:** exit with 1 when any command fails ([a3d2cfb](https://github.com/Doubleshotjs/doubleshot/commit/a3d2cfb3066daf12edb45f46934a8094e1d09d18))
* **runner:** stop other commands without wmic on Windows ([25536ed](https://github.com/Doubleshotjs/doubleshot/commit/25536edf5c84f32364664792cbfe5f1afddfa1e8))


### BREAKING CHANGES

* **runner:** dsr used to exit with 0 if any command succeeded, even when others failed. It now exits with 1, so CI steps whose failures were hidden will start to fail.
## [0.0.22](https://github.com/Doubleshotjs/doubleshot/compare/runner@0.0.21...runner@0.0.22) (2026-08-31)


### Bug Fixes

* **deps:** resolve audited vulnerabilities ([e8b1b0b](https://github.com/Doubleshotjs/doubleshot/commit/e8b1b0bdcf4155db620b3bec5f54a99b39ab6d55))
* **deps:** update dependency tsdown to v0.22.12 ([#1984](https://github.com/Doubleshotjs/doubleshot/issues/1984)) ([fed315f](https://github.com/Doubleshotjs/doubleshot/commit/fed315fe683b156354163e9bddbc8295b1089d01))
* **deps:** update dependency tsdown to v0.22.13 ([#1986](https://github.com/Doubleshotjs/doubleshot/issues/1986)) ([265f337](https://github.com/Doubleshotjs/doubleshot/commit/265f3375f2c50e6634554af6ffb071c6e09f4c03))
* **deps:** update dependency tsdown to v0.22.14 ([#1993](https://github.com/Doubleshotjs/doubleshot/issues/1993)) ([8c7d71c](https://github.com/Doubleshotjs/doubleshot/commit/8c7d71cfe6f05ff37ff60cbda404fa8c6beaee0c))
* **deps:** update dependency tsdown to v0.22.7 ([#1974](https://github.com/Doubleshotjs/doubleshot/issues/1974)) ([21a7303](https://github.com/Doubleshotjs/doubleshot/commit/21a7303a3c99034838957323141a2c8cd93bff85))
* **deps:** update dependency tsdown to v0.22.8 ([#1977](https://github.com/Doubleshotjs/doubleshot/issues/1977)) ([51e0c05](https://github.com/Doubleshotjs/doubleshot/commit/51e0c054275391503121452e7d5d94791806c4c5))
* **deps:** update dependency tsdown to v0.22.9 ([#1980](https://github.com/Doubleshotjs/doubleshot/issues/1980)) ([4842b4a](https://github.com/Doubleshotjs/doubleshot/commit/4842b4a9bbaf2a66ea598c3b5ab49ba98452cda2))
## [0.0.21](https://github.com/Doubleshotjs/doubleshot/compare/runner@0.0.20...runner@0.0.21) (2026-07-13)


### Bug Fixes

* **deps:** update dependency concurrently to v10 ([#1914](https://github.com/Doubleshotjs/doubleshot/issues/1914)) ([fe5f64e](https://github.com/Doubleshotjs/doubleshot/commit/fe5f64e6ac6d13e1739224310ab29ae677cb5b77))
## [0.0.20](https://github.com/Doubleshotjs/doubleshot/compare/runner@0.0.19...runner@0.0.20) (2026-05-08)


### Bug Fixes

* deps issue ([fc1ad69](https://github.com/Doubleshotjs/doubleshot/commit/fc1ad69731a34b9b571d8d8639a2d8385554b016))
* **deps:** update dependency tsdown to ^0.22.0 ([#1879](https://github.com/Doubleshotjs/doubleshot/issues/1879)) ([2a858bb](https://github.com/Doubleshotjs/doubleshot/commit/2a858bb224ff527b81bc2da35b69e7681e8dfca0))
* test issues ([1b4fb27](https://github.com/Doubleshotjs/doubleshot/commit/1b4fb27b21f0f5570eac64356951f1df71de1acc))



## [0.0.19](https://github.com/archergu/doubleshot/compare/runner@0.0.18...runner@0.0.19) (2026-03-31)



## [0.0.18](https://github.com/archergu/doubleshot/compare/runner@0.0.17...runner@0.0.18) (2026-03-31)


### Features

* **builder:** change tsup to tsdown ([76822f1](https://github.com/archergu/doubleshot/commit/76822f124cddde6c005d9cac10b4ea1057cfb077))



## [0.0.17](https://github.com/archergu/doubleshot/compare/runner@0.0.16...runner@0.0.17) (2026-03-14)


### Bug Fixes

* **deps:** update dependency cac to v7 ([#1787](https://github.com/archergu/doubleshot/issues/1787)) ([30a2268](https://github.com/archergu/doubleshot/commit/30a22681e868136cc258edfb39eeeba8e9cc5c20))



## [0.0.16](https://github.com/archergu/doubleshot/compare/runner@0.0.15...runner@0.0.16) (2025-11-13)


### Bug Fixes

* **deps:** update dependency esbuild to ^0.26.0 ([#1682](https://github.com/archergu/doubleshot/issues/1682)) ([a42ede1](https://github.com/archergu/doubleshot/commit/a42ede1b0eee9d8b27113c746282207586ea93b8))
* **deps:** update dependency esbuild to ^0.27.0 ([#1683](https://github.com/archergu/doubleshot/issues/1683)) ([9da7c9e](https://github.com/archergu/doubleshot/commit/9da7c9e169094b286d18d28e80715810eba33dbe))



## [0.0.15](https://github.com/archergu/doubleshot/compare/runner@0.0.14...runner@0.0.15) (2025-09-06)


### Features

* use killOthersOn ([b12278a](https://github.com/archergu/doubleshot/commit/b12278a5fbd0ddd93652304e5486682f7e85320b))



## [0.0.14](https://github.com/archergu/doubleshot/compare/runner@0.0.13...runner@0.0.14) (2025-02-28)



## [0.0.13](https://github.com/archergu/doubleshot/compare/runner@0.0.12...runner@0.0.13) (2025-01-10)


### Features

* **runner:** add electron-builder publish policy config ([7ebe591](https://github.com/archergu/doubleshot/commit/7ebe591d1f8b6fb2c65b52c179874935ddd2668b))
* **runner:** electronBuild.commandName support an array ([f18187c](https://github.com/archergu/doubleshot/commit/f18187c36703411d2b73b2a73a8503436ff2858f))



## [0.0.12](https://github.com/archergu/doubleshot/compare/runner@0.0.11...runner@0.0.12) (2024-12-23)


### Bug Fixes

* **deps:** update dependency bundle-require to v5 ([7046c86](https://github.com/archergu/doubleshot/commit/7046c863d8a96c0beb483354a713d0176b1af94f))
* **deps:** update dependency concurrently to v9 ([a16cf5a](https://github.com/archergu/doubleshot/commit/a16cf5ad817f87c362beff1aad2f64e2b34500b0))
* **deps:** update dependency esbuild to ^0.20.0 ([68f66df](https://github.com/archergu/doubleshot/commit/68f66dfdfd7ce014d43c3fbd5db9f953a5ce42a1))
* **deps:** update dependency esbuild to ^0.21.0 ([c1c729a](https://github.com/archergu/doubleshot/commit/c1c729a6581de914ca10eebdfe7a29975aecee4f))
* **deps:** update dependency esbuild to ^0.22.0 ([b3de0d6](https://github.com/archergu/doubleshot/commit/b3de0d6457b00272b67dbd8203043673292def3c))
* **deps:** update dependency esbuild to ^0.23.0 ([48a4520](https://github.com/archergu/doubleshot/commit/48a452044b4eab29e491e030207bead6ea10f60e))
* **deps:** update dependency esbuild to ^0.24.0 ([01b2b28](https://github.com/archergu/doubleshot/commit/01b2b288249a3a63ede013de357d96c7ce94fc0e))


### Features

* **builder:** extract path when the executable file is dynamically imported ([b916657](https://github.com/archergu/doubleshot/commit/b9166574b16933f3d8ceaf5c3d334d843bc555af))
* **runner:** kill others will use ps-tree to kill all child processes ([75c7ac9](https://github.com/archergu/doubleshot/commit/75c7ac96e7ea785d5a7204cbecbec7a94e76f48a))



## [0.0.11](https://github.com/archergu/doubleshot/compare/runner@0.0.10...runner@0.0.11) (2024-01-15)


### Features

* **runner:** add beforeRun hook, function type ([afe9c4e](https://github.com/archergu/doubleshot/commit/afe9c4eb7747c9827e49362578f9d03c82078e50))
* **runner:** beforeRun hook support command ([21669c9](https://github.com/archergu/doubleshot/commit/21669c9b4d42c91a7828e3b0aaec41a070f4bdc9))
* **runner:** beforeRun hook support node script ([3c3e9cb](https://github.com/archergu/doubleshot/commit/3c3e9cbe01a0d0f2e20113fce1b72353d61daf5f))


### Performance Improvements

* **runner:** optimize some types ([759672e](https://github.com/archergu/doubleshot/commit/759672ea70896fa0fc36563496e96cdb61e1b396))



## [0.0.10](https://github.com/archergu/doubleshot/compare/runner@0.0.9...runner@0.0.10) (2023-11-10)


### Bug Fixes

* **deps:** update dependency esbuild to ^0.19.0 ([38f9d0e](https://github.com/archergu/doubleshot/commit/38f9d0e2d52206948efca1b21b138c52a986e4a3))


### Features

* **runner:** support multi-format line command ([283f769](https://github.com/archergu/doubleshot/commit/283f76908ae1aa6b233c2461a03c47f14ce91823))



## [0.0.9](https://github.com/archergu/doubleshot/compare/runner@0.0.8...runner@0.0.9) (2023-06-15)


### Bug Fixes

* **deps:** update dependency concurrently to v8 ([2eef5d5](https://github.com/archergu/doubleshot/commit/2eef5d5b175d28b19fb5a8514c51069abcc65740))
* **deps:** update dependency esbuild to ^0.15.0 ([5f7f604](https://github.com/archergu/doubleshot/commit/5f7f604cf9c895840bc7b13aa5c9b41524da8dba))
* **deps:** update dependency esbuild to ^0.16.0 ([367d94f](https://github.com/archergu/doubleshot/commit/367d94f1ca517cd2ef7ede8f5cd45e8601d7909d))
* **deps:** update dependency esbuild to ^0.18.0 ([f54d925](https://github.com/archergu/doubleshot/commit/f54d92526d1ac6f72adfaff8e401f2c41ad21839))
* optional peer dependencies check ([ab4857d](https://github.com/archergu/doubleshot/commit/ab4857d299f1639f51340cc53738a0c2ca0a6926))
* **runner:** electron builder will still run if cmd is killed ([2b4cb3a](https://github.com/archergu/doubleshot/commit/2b4cb3af55cb241b7f1219a41fe1417edea12371))
* **runner:** kill other with right signal ([6696df9](https://github.com/archergu/doubleshot/commit/6696df9da57ba3ee6f83e24d6d62af0a3596ec62))


### Features

* add builder dev mode ([b2ef6dc](https://github.com/archergu/doubleshot/commit/b2ef6dce87670d4167e36f19e65a3c07edabbbba))
* **builder:** support wait renderer url(dev mode) ([7b71b30](https://github.com/archergu/doubleshot/commit/7b71b30a3427551331b1fac577a996efde689abf))
* dsr(runner) ([9cbe285](https://github.com/archergu/doubleshot/commit/9cbe2853ae8b5b66b58590e6262305aca41d810b))
* runner support electron-builder ([f378208](https://github.com/archergu/doubleshot/commit/f3782081f55536b313b26e946ba30ba61567ed68))
* **runner:** `only` config now support an array ([48a21dc](https://github.com/archergu/doubleshot/commit/48a21dc6cb161fb050745e8f3a04bfc45caba4e6))
* **runner:** add 'only' option ([b8dcb1c](https://github.com/archergu/doubleshot/commit/b8dcb1c8b220f4f50d28c1208f51a23f675edc56))
* **runner:** if some cmd exit with 0 then will not exit with 1 ([64f1d78](https://github.com/archergu/doubleshot/commit/64f1d785dc8f6b44901c1d901f5b71cd862bc36c))
* **runner:** runner will exit by code 1 if some cmd throw error ([da56e22](https://github.com/archergu/doubleshot/commit/da56e2278f0a58b67400e65180c29d1918fc7b0a))
* **runner:** support filter option ([16c8588](https://github.com/archergu/doubleshot/commit/16c85885b47ec200c4a79d5cd6ca9088441c139d))
* **runner:** support inline option '--disable-electron-build' ([dfb401f](https://github.com/archergu/doubleshot/commit/dfb401fe7e80f7e07faf201c1be480ecf5ae6daf))
* **runner:** support run commands by alias ([0e79c0e](https://github.com/archergu/doubleshot/commit/0e79c0e1baef2cd0f6bb56032e749f52e829561d))



## [0.0.8](https://github.com/archergu/doubleshot/compare/runner@0.0.7...runner@0.0.8) (2023-06-14)


### Bug Fixes

* **deps:** update dependency concurrently to v8 ([2eef5d5](https://github.com/archergu/doubleshot/commit/2eef5d5b175d28b19fb5a8514c51069abcc65740))
* **deps:** update dependency esbuild to ^0.15.0 ([5f7f604](https://github.com/archergu/doubleshot/commit/5f7f604cf9c895840bc7b13aa5c9b41524da8dba))
* **deps:** update dependency esbuild to ^0.16.0 ([367d94f](https://github.com/archergu/doubleshot/commit/367d94f1ca517cd2ef7ede8f5cd45e8601d7909d))
* **deps:** update dependency esbuild to ^0.18.0 ([f54d925](https://github.com/archergu/doubleshot/commit/f54d92526d1ac6f72adfaff8e401f2c41ad21839))
* optional peer dependencies check ([ab4857d](https://github.com/archergu/doubleshot/commit/ab4857d299f1639f51340cc53738a0c2ca0a6926))
* **runner:** electron builder will still run if cmd is killed ([2b4cb3a](https://github.com/archergu/doubleshot/commit/2b4cb3af55cb241b7f1219a41fe1417edea12371))
* **runner:** kill other with right signal ([6696df9](https://github.com/archergu/doubleshot/commit/6696df9da57ba3ee6f83e24d6d62af0a3596ec62))


### Features

* add builder dev mode ([b2ef6dc](https://github.com/archergu/doubleshot/commit/b2ef6dce87670d4167e36f19e65a3c07edabbbba))
* **builder:** support wait renderer url(dev mode) ([7b71b30](https://github.com/archergu/doubleshot/commit/7b71b30a3427551331b1fac577a996efde689abf))
* dsr(runner) ([9cbe285](https://github.com/archergu/doubleshot/commit/9cbe2853ae8b5b66b58590e6262305aca41d810b))
* runner support electron-builder ([f378208](https://github.com/archergu/doubleshot/commit/f3782081f55536b313b26e946ba30ba61567ed68))
* **runner:** `only` config now support an array ([48a21dc](https://github.com/archergu/doubleshot/commit/48a21dc6cb161fb050745e8f3a04bfc45caba4e6))
* **runner:** add 'only' option ([b8dcb1c](https://github.com/archergu/doubleshot/commit/b8dcb1c8b220f4f50d28c1208f51a23f675edc56))
* **runner:** runner will exit by code 1 if some cmd throw error ([da56e22](https://github.com/archergu/doubleshot/commit/da56e2278f0a58b67400e65180c29d1918fc7b0a))
* **runner:** support filter option ([16c8588](https://github.com/archergu/doubleshot/commit/16c85885b47ec200c4a79d5cd6ca9088441c139d))
* **runner:** support run commands by alias ([0e79c0e](https://github.com/archergu/doubleshot/commit/0e79c0e1baef2cd0f6bb56032e749f52e829561d))



## [0.0.7](https://github.com/archergu/doubleshot/compare/runner@0.0.6...runner@0.0.7) (2023-06-14)


### Bug Fixes

* **deps:** update dependency concurrently to v8 ([2eef5d5](https://github.com/archergu/doubleshot/commit/2eef5d5b175d28b19fb5a8514c51069abcc65740))
* **deps:** update dependency esbuild to ^0.15.0 ([5f7f604](https://github.com/archergu/doubleshot/commit/5f7f604cf9c895840bc7b13aa5c9b41524da8dba))
* **deps:** update dependency esbuild to ^0.16.0 ([367d94f](https://github.com/archergu/doubleshot/commit/367d94f1ca517cd2ef7ede8f5cd45e8601d7909d))
* **deps:** update dependency esbuild to ^0.18.0 ([f54d925](https://github.com/archergu/doubleshot/commit/f54d92526d1ac6f72adfaff8e401f2c41ad21839))
* optional peer dependencies check ([ab4857d](https://github.com/archergu/doubleshot/commit/ab4857d299f1639f51340cc53738a0c2ca0a6926))
* **runner:** kill other with right signal ([6696df9](https://github.com/archergu/doubleshot/commit/6696df9da57ba3ee6f83e24d6d62af0a3596ec62))


### Features

* add builder dev mode ([b2ef6dc](https://github.com/archergu/doubleshot/commit/b2ef6dce87670d4167e36f19e65a3c07edabbbba))
* **builder:** support wait renderer url(dev mode) ([7b71b30](https://github.com/archergu/doubleshot/commit/7b71b30a3427551331b1fac577a996efde689abf))
* dsr(runner) ([9cbe285](https://github.com/archergu/doubleshot/commit/9cbe2853ae8b5b66b58590e6262305aca41d810b))
* runner support electron-builder ([f378208](https://github.com/archergu/doubleshot/commit/f3782081f55536b313b26e946ba30ba61567ed68))
* **runner:** `only` config now support an array ([48a21dc](https://github.com/archergu/doubleshot/commit/48a21dc6cb161fb050745e8f3a04bfc45caba4e6))
* **runner:** add 'only' option ([b8dcb1c](https://github.com/archergu/doubleshot/commit/b8dcb1c8b220f4f50d28c1208f51a23f675edc56))
* **runner:** runner will exit by code 1 if some cmd throw error ([da56e22](https://github.com/archergu/doubleshot/commit/da56e2278f0a58b67400e65180c29d1918fc7b0a))
* **runner:** support filter option ([16c8588](https://github.com/archergu/doubleshot/commit/16c85885b47ec200c4a79d5cd6ca9088441c139d))
* **runner:** support run commands by alias ([0e79c0e](https://github.com/archergu/doubleshot/commit/0e79c0e1baef2cd0f6bb56032e749f52e829561d))



## [0.0.6](https://github.com/archergu/doubleshot/compare/runner@0.0.5...runner@0.0.6) (2023-02-09)


### Features

* **runner:** `only` config now support an array ([48a21dc](https://github.com/archergu/doubleshot/commit/48a21dc6cb161fb050745e8f3a04bfc45caba4e6))



## [0.0.5](https://github.com/archergu/doubleshot/compare/runner@0.0.4...runner@0.0.5) (2023-01-10)


### Features

* **runner:** add 'only' option ([b8dcb1c](https://github.com/archergu/doubleshot/commit/b8dcb1c8b220f4f50d28c1208f51a23f675edc56))



## [0.0.4](https://github.com/archergu/doubleshot/compare/runner@0.0.3...runner@0.0.4) (2023-01-02)



## [0.0.3](https://github.com/archergu/doubleshot/compare/runner@0.0.2...runner@0.0.3) (2023-01-01)



## [0.0.2](https://github.com/archergu/doubleshot/compare/runner@0.0.1...runner@0.0.2) (2022-12-26)


### Bug Fixes

* **deps:** update dependency esbuild to ^0.16.0 ([367d94f](https://github.com/archergu/doubleshot/commit/367d94f1ca517cd2ef7ede8f5cd45e8601d7909d))
* **runner:** kill other with right signal ([6696df9](https://github.com/archergu/doubleshot/commit/6696df9da57ba3ee6f83e24d6d62af0a3596ec62))


### Features

* **runner:** support filter option ([16c8588](https://github.com/archergu/doubleshot/commit/16c85885b47ec200c4a79d5cd6ca9088441c139d))



## [0.0.1](https://github.com/archergu/doubleshot/compare/runner@0.1.0-beta.0...runner@0.0.1) (2022-09-02)


### Bug Fixes

* **deps:** update dependency esbuild to ^0.15.0 ([5f7f604](https://github.com/archergu/doubleshot/commit/5f7f604cf9c895840bc7b13aa5c9b41524da8dba))



# [0.1.0-beta.0](https://github.com/archergu/doubleshot/compare/runner@0.1.0-alpha.3...runner@0.1.0-beta.0) (2022-08-03)



# [0.1.0-alpha.3](https://github.com/archergu/doubleshot/compare/runner@0.1.0-alpha.2...runner@0.1.0-alpha.3) (2022-07-21)



# [0.1.0-alpha.2](https://github.com/Doubleshotjs/doubleshot/compare/runner@0.1.0-alpha.1...runner@0.1.0-alpha.2) (2022-07-19)



# [0.1.0-alpha.1](https://github.com/Doubleshotjs/doubleshot/compare/runner@0.1.0-alpha.0...runner@0.1.0-alpha.1) (2022-07-19)



# 0.1.0-alpha.0 (2022-07-11)


### Bug Fixes

* optional peer dependencies check ([ab4857d](https://github.com/Doubleshotjs/doubleshot/commit/ab4857d299f1639f51340cc53738a0c2ca0a6926))


### Features

* add builder dev mode ([b2ef6dc](https://github.com/Doubleshotjs/doubleshot/commit/b2ef6dce87670d4167e36f19e65a3c07edabbbba))
* **builder:** support wait renderer url(dev mode) ([7b71b30](https://github.com/Doubleshotjs/doubleshot/commit/7b71b30a3427551331b1fac577a996efde689abf))
* dsr(runner) ([9cbe285](https://github.com/Doubleshotjs/doubleshot/commit/9cbe2853ae8b5b66b58590e6262305aca41d810b))
* runner support electron-builder ([f378208](https://github.com/Doubleshotjs/doubleshot/commit/f3782081f55536b313b26e946ba30ba61567ed68))
* **runner:** support run commands by alias ([0e79c0e](https://github.com/Doubleshotjs/doubleshot/commit/0e79c0e1baef2cd0f6bb56032e749f52e829561d))



