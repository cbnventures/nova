//! UniFFI boundary that exposes the [__WORKSPACE_TITLE__] core crate to Swift and
//! Kotlin.
//!
//! Keep this crate thin: convert between foreign-friendly types and the core
//! API so the core crate stays free of binding concerns.
//!
//! Since: UNRELEASED

uniffi::setup_scaffolding!();

/// Returns the core crate's greeting to Swift and Kotlin callers.
///
/// UniFFI generates the foreign function from this signature, so changes here
/// change the Swift and Kotlin APIs.
///
/// Since: UNRELEASED
#[must_use]
#[uniffi::export]
pub fn greeting(name: &str) -> String {
    [__RUST_CRATE_IDENTIFIER__]_core::greeting(name)
}

#[cfg(test)]
mod tests {
    use super::greeting;

    #[test]
    fn forwards_the_core_greeting() {
        assert_eq!(greeting("Nova"), "Hello, Nova!");
    }
}
