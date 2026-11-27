## AIMS v0.1.6-beta.7

### New features

- **Voice input (experimental)**: Speak into a headset, for example "記録、挿管" (record, intubation) or "記録、フェンタ、100 マイクログラム" (record, fentanyl, 100 micrograms), and the entry is recorded without any internet connection and read back to you. Entries made by voice are shown in yellow as "Unconfirmed", so check them on screen after surgery. A speech recognition model must be placed on the PC, and voice input is available only when the display language is Japanese.
- **Encryption of case data**: Case data is now saved encrypted, in case a PC is stolen or files are taken out of the hospital. **After updating to this version, a key setup screen appears the first time an administrator logs in.** Use "Create New Key" to create a recovery code, print it and keep it in a safe place. Cases cannot be started on a PC without the key. If the recovery code is lost, the case data can no longer be read.
- **Taking over a case when a PC breaks during surgery (multiple-PC setup)**: You can now continue recording on another PC with "Resume Case" in the case list. Waveforms are now also sent to the shared folder every 5 minutes, so at most about 5 minutes before the failure are lost (they can be filled in later with "Join Waveforms from Before Takeover..."). **Update all PCs to this version before using this feature.** See Chapter D of "Installation and Update Manual".
- **Recording while monitor data was interrupted**: Drugs, fluids and events can now be placed at the intended time even during periods without monitor data, such as while a cable was disconnected.
- **Magnesium and potassium preparations**: "Continuous infusion" on the dosing screen was changed to "Drip infusion". **Magnesium and potassium preparations recorded as continuous infusions before this version are not displayed correctly.**
- **Gabexate**: "Drip infusion" was added to the dosing screen.
- **Dosing screens**: When opened, an input field is now selected so that you can type right away (the mL/h field during a continuous infusion).
- **Medical Knowledge Base**: Search hits in a document are now marked in yellow beside the scroll bar.

### Fixes

- In the Fluids dock, the start edge of a finished fluid bar could be dragged past its end, leaving a bar that could not be deleted. This is fixed.
- The red warning shown when body weight is not entered overlapped the recording time field on the dosing screen. This is fixed.
- The text on oxytocin bars was shown as "5u" and is now "5 U".
- In the preoperative patient list and the case list, row numbers did not start from 1 after filtering. This is fixed.
- "Roll Back to Previous Version..." took more than 20 seconds to show its confirmation. This is now shorter, and you are told in advance if a backup is missing.
- In a multiple-PC setup, the License Agreement was shown again when installing on the second and later PCs. It is no longer shown if it was accepted on the first PC.
- In the Medical Knowledge Base, you could not move to search hits inside collapsed lists, and switching the theme returned you to the top of the document. Both are fixed.
- Text could be typed into the explanations in the New Drug Registration wizard. This is fixed.
- Opening the Drug menu, various screens and the Medical Knowledge Base now takes less time.

### Not yet fully checked on actual Windows PCs

Encryption of case data, taking over a case when a PC breaks and how waveforms are sent, the speed of rolling back to the previous version, the License Agreement on the second and later PCs, and the speed of opening screens. Please let us know if you notice anything unusual. Voice input has not yet been checked with real voices in the operating room.

### System requirements

- Windows 10 / 11 (64-bit). It does not run on 32-bit Windows.

### Notes

This is a beta version. Test it thoroughly before using it in actual practice.
Please send feedback and bug reports to aims.nu.support@gmail.com (also shown in Help → About AIMS-nu in the application). Do not send screens or files showing patient information.
