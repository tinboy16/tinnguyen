---
slug: ar-io-staking-settings
title: Delegated Staking Settings
---

## Overview

Gateway operators can choose to allow others to stake tokens on their gateway. This is known as "delegated staking," and it increases the total number of tokens staked to a specific gateway. The additional staked tokens result in a higher stake weight for the gateway—increasing its likelihood of being selected as an observer and potentially earning additional rewards for a given epoch (assuming the gateway's observer operates properly). To incentivize this, you can set a percentage of your gateway and observer rewards to be distributed to those who delegate stake to your gateway.

By default, delegated staking is disabled. You will need to enable it and configure your settings by running the `update-gateway-settings` script from the testnet contract repository.

## Installing the Testnet Contract Repository

Enabling delegated staking can be done easily by running a script in the [testnet-contract](https://github.com/ar-io/testnet-contract) repository on GitHub.

If you already have this repository cloned, make sure it is updated to the latest version by opening it in your terminal and running `git pull`.

If you encounter an error, try running `git stash` to discard any local changes you may have made, and then run `git pull` again.

If you have not installed the repository yet, make sure you have [git](https://git-scm.com/) installed on your computer, navigate to the directory where you want to store it, and run:

```bash
git clone https://github.com/ar-io/testnet-contract
```

This will clone all files from GitHub into a new directory on your computer.

## Installing Dependencies

Once the repository is cloned, you need to install the dependencies it requires to run. We do this using [Yarn](https://yarnpkg.com/).

Navigate your terminal into the newly created repository directory:

```bash
cd testnet-contract
```

Then install the dependencies with:

```bash
yarn install
```

## Providing Your Wallet

To update your gateway settings, you need to run the script using the wallet associated with your gateway. The easiest way to provide your wallet is to set the path to your keyfile in your `.env` file as `WALLET_FILE_PATH`.

You will need a small amount of AR in this wallet to pay for the interaction transaction.

Example content in `.env`:

```plaintext
WALLET_FILE_PATH=<path/to/wallet>
```

## Running the Script

Once the repository is set up and your wallet is provided, all that remains is to run the script. This can be done with a single command in your terminal.

Make sure your terminal is in the root directory of the `testnet-contract` repository (the folder named `testnet-contract`), and run this command:

```bash
yarn update-gateway-settings
```

You will be prompted in your terminal to enter values for various settings on your gateway. The default value for each prompt is your current setting, so if you do not want to change something, simply press ENTER to move to the next prompt.

After entering all required information, you will be asked to confirm your gateway details before submitting the transaction.
-   **Enter a friendly name for your gateway**: This is the name or `label` for your gateway.
-   **Enter your domain for this gateway**: This is the domain name for your gateway. It should be the full domain without any protocol prefix ("http/https"). Example: "imtran.site".
-   **Enter port used for this gateway**: The primary access port people should use to connect to your gateway. Except for certain advanced use cases, this value should be 443.
-   **Enter protocol used for this gateway**: http or https. Most users will want to use https.
-   **Enter gateway properties transaction ID (use default if not sure)**: The Arweave TxId for your gateway properties settings. This feature is not yet widely deployed, so most people will simply press `ENTER` to accept the default value.
-   **Enter short note to further describe this gateway**: A brief description of your gateway. Must be 256 characters or fewer.
-   **Enter the observer wallet public address**: The public wallet address used for your Observer. It defaults to the wallet currently being used to join the network.
-   **Enable or disable auto staking?**: If enabled, rewards will automatically be staked to your gateway instead of being transferred to your wallet.
-   **Enable or disable delegated staking?**: Do you want to allow others to stake tokens on your gateway? `y` for yes or `n` for no.
-   **Enter the percent of gateway and observer rewards given to delegates**: What percentage of your gateway rewards do you want to share with delegated stakers? The default is 10%.
-   **Enter the minimum delegate stake for this gateway (in IO)**: The minimum number of tokens someone must stake to delegate to your gateway. The default is 100.
-   **CONFIRM GATEWAY DETAILS?**: This is your final opportunity to review all your settings before submitting the transaction. `y` to confirm and submit, `n` to cancel.
