//! Runs the UniFFI binding generator pinned to this workspace's UniFFI version.
//!
//! The generator must match the UniFFI version compiled into the FFI library,
//! so it is built from this workspace instead of installed globally.
//!
//! Since: UNRELEASED

fn main() {
    uniffi::uniffi_bindgen_main();
}
