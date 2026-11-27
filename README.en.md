[日本語](README.md) | **English**

# AIMS-ν (AIMS-nu) Anesthesia Record System

AIMS-ν is an anesthesia record application for Windows PCs in the operating room. It imports vital signs and waveforms from patient monitors, lets you record drugs, infusions and events on screen, and prints the anesthesia chart and exports XML for JSA PIMS.

> [!IMPORTANT]
> This is a **limited-access page** that only colleagues invited by the developer can see. The software is in beta, and we are collecting bug reports and feedback on usability while you use it.
> Please do not forward this page or the download files to anyone else. If someone would like to try it, please introduce them to the developer (Article 4 of the License Agreement).

## Main features

- **Automatic import from monitors**: Connects to Nihon Kohden (CSM-1502, BSM-6501) and Philips IntelliVue (MX550) monitors over serial (RS-232C) and records vital signs automatically. Waveforms such as ECG, EEG and arterial pressure are saved as EDF files.
- **Recording**: Record drugs (bolus and continuous infusion), fluids and blood products, blood loss and urine output, and events by clicking on the timeline or with one-touch buttons.
- **Predicted drug concentrations**: Shows predicted plasma and effect-site concentration curves for propofol, fentanyl, remifentanil, rocuronium, dexmedetomidine and remimazolam (for reference only).
- **Patient information and preoperative assessment**: Preoperative patient list, preoperative assessment, blood test results, postoperative rounds and adverse events.
- **Output**: Print the anesthesia chart or save it as PDF, export XML for JSA PIMS, and export anonymized vital sign data for research.
- **Case search and statistics**: Search past cases by conditions, and run descriptive statistics and group comparisons.
- **Multiple-PC setup**: Share settings and cases between operating room PCs through a shared folder on the hospital network. A new version only needs to be placed in the shared folder once; each PC updates itself at startup.
- **No internet required**: Everything, including text recognition and the AI features, runs on PCs inside the hospital.
- **Display languages**: Japanese and English.

## System requirements

| Item | Requirement |
|---|---|
| OS | Windows 10 / 11 (64-bit). 32-bit and ARM versions of Windows and macOS are not supported |
| CPU | 64-bit (x64), 2 cores or more (4 cores or more recommended) |
| Memory | 8 GB or more (16 GB or more recommended) |
| Free storage | 5 GB or more (10 GB or more recommended). The application itself is about 900 MB |
| Screen | 1366 × 768 or higher (1920 × 1080 or higher recommended) |
| Monitor connection | RS-232C-to-USB adapter cable (see "Equipment Setup Guide" in the in-app manual for tested models) |

You do not need to install any additional runtime (.NET, Visual C++ Redistributable, etc.).

## Download

1. Open the latest version under **Releases** on the right side of this page.
2. Download the distribution file (`AIMS-nu-<version>-x64`) under **Assets**.
3. Right-click the downloaded file → "Properties" → on the "General" tab, check **"Unblock"** at the bottom and click "OK" before extracting it. Otherwise Windows may show a warning every time you open a program inside it.

After extracting, the `AIMS-nu-<version>-x64` folder contains three folders: `AIMS-nu\`, `entry\` and `installer\`. All three are required, so always handle the whole folder.

## Installation

First, choose a setup.

| Setup | When to use |
|---|---|
| Standalone | Use on a single PC only (also choose this to try the software) |
| Multiple PCs | Share settings and cases between several operating room PCs through a shared folder |

### Standalone (one PC)

1. Copy the whole `AIMS-nu-<version>-x64` folder to the PC.
2. Double-click `installer\installer.exe` (administrator rights on the PC are required).
3. Choose the display language (日本語 / English), then read and accept the License Agreement (first time only).
4. Choose "Standalone" and click "OK". You can usually keep the default install location `C:\AIMS`.
5. Shortcuts named "AIMS_nu", "Preoperative Patient List" and "Case Search" are created on the desktop.

### Multiple PCs

1. On the first PC, run `installer\installer.exe`, choose "Multiple PCs", and enter the location of the shared folder, the number of operating rooms and this PC's operating room. The shared folder and the application are set up.
2. On the second and later PCs, run `aims-nu\installer\installer.exe` inside the shared folder and choose this PC's operating room.

### After installation

Open the application and follow "Getting Started (Quick Start Guide)" in **Help ▶ User Manual** to make the initial settings such as the facility name, drugs and communication settings. Detailed installation and update steps are in "Installation and Update Manual" in the same manual. When you consult your hospital's IT department, "Installation Checklist (IT Department and Anesthesiology)" in the manual will help. The file at the top of the distribution folder ("はじめにお読みください（導入チェックリスト）.html") has the same content in Japanese only.

> [!NOTE]
> If you use antivirus software, we recommend excluding the install location (e.g. `C:\AIMS`) from scanning. In a multiple-PC setup, keep the clocks of all PCs synchronized (NTP).

## Updating to a new version

1. Download and extract the new version (same steps as "Download" above).
2. On a PC where AIMS-ν is installed, double-click `AIMS-nu-<version>-x64\publish_to_shared.bat`.
3. Check the destination and "current version → new version" shown, then type `Y`.
4. Each PC is updated the next time it is started from the desktop shortcut. PCs in use can also be updated.

Changes in each version are listed in [CHANGELOG.md](CHANGELOG.md) (Japanese only). How to return to the previous version if a problem occurs is described in Chapter C of "Installation and Update Manual".

## Feedback and bug reports

We welcome your impressions, opinions on usability and bug reports. Please e-mail the developer.

- E-mail: **aims.nu.support@gmail.com** (also shown in "Help ▶ About AIMS-nu" in the application)
- Helpful details: the version you use, which screen, what you did, and what happened (a picture of the screen is even better)

> [!CAUTION]
> **Do not send screens showing patient information (name, ID, date of birth, etc.) or case files.** When you send a picture of the screen, hide the patient information.

## Notes on use

- This software is a recording and clerical support tool that helps create anesthesia records. **It is not certified as a medical device program.**
- Predicted concentrations, doses, knowledge base content and other displayed information are for reference only. Clinical decisions are the responsibility of the healthcare professional using the software.
- Always check the content of the record yourself before finalizing and saving it.
- This is a beta version. Test it thoroughly before using it in actual practice, and back up your data regularly.
- Handle patient information according to the rules of your facility.

## License

- This software is not open source. The terms of use are set out in the [License Agreement](legal/LICENSE_en.txt) ([Japanese original](legal/LICENSE.txt)). It is also shown during installation.
- The list and licenses of third-party open source software included are in [THIRD_PARTY_NOTICES_en.txt](legal/THIRD_PARTY_NOTICES_en.txt) ([Japanese](legal/THIRD_PARTY_NOTICES.txt)). The same files are included in the distribution, and those are the authoritative copies for each version.

Copyright (C) 2025-2026 Hiroshi Makazu. All rights reserved.
