//! Core logic for the [__WORKSPACE_TITLE__] package.
//!
//! Keep platform-independent behavior in this crate so every consumer, from
//! native clients to tests, shares one implementation.
//!
//! Since: UNRELEASED

/// Builds the greeting returned by the starter.
///
/// Replace this example with the package's own logic. It exists so the
/// generated workspace starts with a documented public item and its tests.
///
/// Since: UNRELEASED
#[must_use]
pub fn greeting(name: &str) -> String {
    let trimmed_name = name.trim();

    if trimmed_name.is_empty() {
        return String::from("Hello!");
    }

    format!("Hello, {trimmed_name}!")
}

#[cfg(test)]
mod tests {
    use super::greeting;

    #[test]
    fn greets_a_named_person() {
        assert_eq!(greeting("Nova"), "Hello, Nova!");
    }

    #[test]
    fn trims_surrounding_whitespace() {
        assert_eq!(greeting("  Nova  "), "Hello, Nova!");
    }

    #[test]
    fn falls_back_when_the_name_is_blank() {
        assert_eq!(greeting("   "), "Hello!");
    }
}
